(() => {
  "use strict";
  const { categories, projects, stages } = window.northspokeCatalog;
  const lookup = new Map(projects.map(project => [project.id, project]));
  const shelves = new Map(categories.map(category => [category.id, category]));
  const archive = {id:"projects", title:"Project archive"};
  const briefs = {id:"plans", title:"Project briefs"};
  const aliases = {pilots:"calgary", collection:"creative", workflow:"project/invoice-match", top:"home", contact:"services"};
  const inquiry = "https://docs.google.com/forms/d/e/1FAIpQLSf6fE7ewIV0V7RTPpSQfI7HcpCGQrVLHRB1SHDPEezyTbsoKw/viewform";
  const home = document.getElementById("gallery-home");
  const view = document.getElementById("route-view");
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("site-navigation");
  const searchTerms = new Map();
  let previous = null;

  function toggleMenu(expanded) {
    menu.setAttribute("aria-expanded", String(expanded));
    navigation.classList.toggle("expanded", expanded);
  }
  menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", () => toggleMenu(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      toggleMenu(false);
      menu.focus();
    }
  });

  function escape(value) {
    const chars = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
    return String(value).replace(/[&<>"']/g, char => chars[char]);
  }
  const arrow = '<span aria-hidden="true">↗</span>';

  function entries(id) {
    if (id === "projects") return projects;
    if (id === "plans") return projects.filter(p => p.test || p.stage === "plan" || p.sample);
    return projects.filter(p => p.categories[0] === id);
  }
  function breadcrumb(shelf) {
    return '<nav class="backline" aria-label="Breadcrumb"><a href="#projects">Archive</a>' +
      (shelf ? '<span aria-hidden="true">/</span><a href="#'+shelf.id+'">'+escape(shelf.title)+'</a>' : '')+'</nav>';
  }

  function shelvesMarkup() {
    return '<div class="shelves">'+categories.map(shelf =>
      `<a class="shelf shelf-${shelf.id}" href="#${shelf.id}"><span class="shelf-mark" aria-hidden="true"></span><span class="shelf-copy"><strong>${escape(shelf.title)}</strong><small>${escape(shelf.description)}</small></span><span class="shelf-arrow" aria-hidden="true">↗</span></a>`
    ).join("")+'</div>';
  }
  function matchProject(p, words) {
    const text = [p.title,p.summary,p.audience,shelves.get(p.categories[0]).title,stages[p.stage]].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  }
  function updateListing(shelf, query) {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const listing = document.getElementById("listing");
    const status = document.getElementById("result-count");

    const found = entries(shelf.id).filter(p => matchProject(p,words));
    status.textContent = found.length+' '+(found.length===1?'project':'projects');
    if (!found.length) {
      listing.innerHTML = '<p class="empty">No projects match your search.</p>';
    } else {
       listing.innerHTML = '<div class="card-grid">'+found.map(window.projectCards.card).join("")+'</div>';
     }
   }
  function directory(shelf) {
    const isArchive = shelf.id === "projects";
    view.innerHTML = (isArchive ? '' : breadcrumb())+`<section class="archive" aria-labelledby="page-title">
      <header class="archive-head"><div><h1 id="page-title" tabindex="-1">${escape(shelf.title)}</h1>${shelf.description ? '<p>'+escape(shelf.description)+'</p>' : ''}</div>
      <label class="search"><span class="visually-hidden">Search ${isArchive ? "all projects" : "this collection"}</span><input id="filter-projects" type="search" autocomplete="off" placeholder="Search ${isArchive ? "all projects" : "this collection"}"></label></header>
      <p id="result-count" role="status"></p><div id="listing"></div></section>`;
    const input = document.getElementById("filter-projects");
    input.value = searchTerms.get(shelf.id) || "";
    updateListing(shelf,input.value);
    input.addEventListener("input", () => {
      searchTerms.set(shelf.id,input.value);
      updateListing(shelf,input.value);
    });
  }
  function note(heading, text) {
    return '<section class="note"><h2>'+heading+'</h2><p>'+escape(text)+'</p></section>';
  }
  function projectUrl(p, mode) {
    const url = new URL(p.link, location.href);
    if (p.id === "photon-maze") url.searchParams.set("v","prism1");
    if (p.bundle || p.id === "demo-recap") {
      url.searchParams.set("v","arc8");
      url.searchParams.set(mode,"1");
    }
    return url.href;
  }

  let stopSizing = null;
  function sizeWorkspace(frame) {
    const doc = frame.contentDocument;
    const content = doc?.querySelector(".bench-main") || doc?.querySelector("#board")?.closest("main");
    if (!content) return;
    const update = () => {
      const height = Math.ceil(content.getBoundingClientRect().height);
      if (height > 0 && frame.isConnected) frame.style.height = height + "px";
    };
    const observer = new ResizeObserver(update);
    observer.observe(content);
    update();
    stopSizing = () => observer.disconnect();
  }

  function detail(p) {
    const shelf = shelves.get(p.categories[0]);
    const label = window.projectCards.label(p);
    const external = p.link && new URL(p.link,location.href).origin !== location.origin;
    const canEmbed = p.link && !external;
    const tool = Boolean(p.bundle || p.id === "demo-recap");
    const sample = p.sample ? `<section class="sample"><h2>${p.stage === "prompt" ? "Original prompt" : "Worksheet"}</h2><pre id="sample-text">${escape(p.sample)}</pre><button class="copy" id="copy-sample" type="button">${escape(p.sampleTitle)}</button> <span role="status" id="copy-status"></span></section>` : "";
    const trailer = p.video ? `<details class="trailer"><summary>Watch gameplay</summary><video controls playsinline preload="none" poster="${escape(p.image)}" src="${escape(p.video)}"></video></details>` : "";
    const download = p.download ? `<a class="direct-link" href="${escape(p.download)}" download>Download the original project (.zip)</a>` : "";
    const separate = canEmbed ? `<a class="direct-link" href="${escape(projectUrl(p,"standalone"))}" target="_blank" rel="noopener">Open in a new tab ${arrow}</a>` : "";
    let content;
    if (canEmbed) {
      content = `<div class="live-pane${tool ? "" : " stage-game"}"><iframe title="${escape(p.title)} workspace" allow="fullscreen; autoplay" allowfullscreen></iframe></div>`;
    } else if (p.link) {
      content = `<section class="special-project"><p>${escape(p.deliverable)}</p><a class="gold-button" href="${escape(p.link)}">${escape(p.action)} ${arrow}</a></section>`;
    } else {
      content = '<section class="special-project">'+(sample || note("Inside the project",p.deliverable))+'</section>';
    }
    view.innerHTML = breadcrumb(shelf)+`<article class="project-open"><div class="folio-shell"><div class="folio-inner">
      <header class="folio-heading"><div><p class="eyebrow">${escape(label)}</p><h1 id="page-title" tabindex="-1">${escape(p.title)}</h1><p>${escape(p.summary)}</p></div>${separate}</header>${content}
      </div></div><details class="folio-notes"><summary>Project notes</summary><div class="story-notes">${note("Who it’s for",p.audience)}${external ? "" : note("Inside the project",p.deliverable)}${p.test ? note("Field test",p.test) : ""}${p.link ? sample : ""}${trailer}${download}</div></details></article>`;
    if (canEmbed) {
      const frame = view.querySelector("iframe");
      if (tool || p.id === "photon-maze") frame.addEventListener("load", () => { if (frame.isConnected) sizeWorkspace(frame); },{once:true});
      frame.src=projectUrl(p,"embed");
    }
    if (p.sample) document.getElementById("copy-sample").addEventListener("click",async ()=>{
      const text=document.getElementById("sample-text"), status=document.getElementById("copy-status");
      try { await navigator.clipboard.writeText(text.textContent);status.textContent="Copied."; }
      catch { const range=document.createRange();range.selectNodeContents(text);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent="Text selected. Use your device’s Copy command."; }
    });
    const video=view.querySelector("video");
    if (video) {
      const trailerPanel=video.closest("details");
      const notesPanel=trailerPanel.parentElement.closest("details");
      [trailerPanel,notesPanel].forEach(panel=>panel.addEventListener("toggle",()=>{if(!panel.open)video.pause();}));
    }
  }
  function profile(contact) {
    const heading = contact ? "Get in touch." : "I’m Henry.";
    const copy = contact ? "Have a website in mind, a tool your team needs, or feedback on something you tried? I’d love to hear from you." : "I’m an independent developer in Calgary. I design and build websites, make browser games, and write small tools for everyday work.";
    const second = contact ? "For a website project, I can help with design, development and deployment." : "";
    const cta = contact ? "Open contact form" : "Contact me";
    view.innerHTML = `<article class="profile"><p class="eyebrow">${contact ? "Contact" : "Henry Shi · Calgary, Alberta"}</p><h1 id="page-title" tabindex="-1">${heading}</h1><p class="deck">${copy}</p>${second ? '<p>'+second+'</p>' : ''}<a class="gold-button" href="${contact ? inquiry : '#services'}">${cta} ${arrow}</a></article>`;
  }
  function route() {
    toggleMenu(false);
    if (stopSizing) {stopSizing();stopSizing=null;}
    window.projectCards.onRoute();
    const fragment = location.hash.slice(1);
    const page = Object.hasOwn(aliases,fragment) ? aliases[fragment] : fragment || "home";
    const project = page.startsWith("project/") ? lookup.get(page.slice(8)) : null;
    const shelf = page==="projects" ? archive : page==="plans" ? briefs : shelves.get(page);
    const atHome = page==="home";
    home.hidden = !atHome;view.hidden = atHome;
    let title = "Henry Shi";
    if(atHome) view.replaceChildren();
    else if(shelf){directory(shelf);title=shelf.title;}
    else if(project){detail(project);title=project.title;}
    else if(page==="about"||page==="services"){profile(page==="services");title=page==="about"?"Henry Shi":"Contact";}
    else {view.innerHTML='<section class="profile"><h1 id="page-title" tabindex="-1">Page not found</h1><a class="gold-button" href="#projects">Open the archive →</a></section>';title="Page not found";}
    for(const link of navigation.querySelectorAll("a")) {
      const current=link.hash==="#"+page;
      if(current)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
    }
    document.title=title+" · Northspoke Works";
    if(previous!==null && previous!==page) {
      const heading = document.getElementById(atHome ? "index-title" : "page-title");
      heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});
      const back = history.state?.cardReturn;
       const card = previous.startsWith("project/") && back?.route === location.hash
         ? Array.from(view.querySelectorAll("a.project-card")).find(a=>a.dataset.project===back.project) : null;
       if (card) {card.focus({preventScroll:true});window.scrollTo(0,back.y);}
       else window.scrollTo(0,0);
    }
    previous=page;
  }
  document.getElementById("home-collections").innerHTML = shelvesMarkup();
  window.projectCards.bind(view,lookup);
  document.querySelector(".skip").addEventListener("click",event=>{event.preventDefault();document.getElementById("main").focus();});
  window.addEventListener("hashchange",route);route();
})();

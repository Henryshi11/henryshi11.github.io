(() => {
  "use strict";

  const {categories, projects} = window.portfolioCatalog;
  const byId = new Map(projects.map(project => [project.id, project]));
  const sections = new Map(categories.map(section => [section.id, section]));
  const home = document.querySelector("#home");
  const view = document.querySelector("#route-view");
  const inquiry = "https://docs.google.com/forms/d/e/1FAIpQLSf6fE7ewIV0V7RTPpSQfI7HcpCGQrVLHRB1SHDPEezyTbsoKw/viewform";
  const aliases = new Map(Object.entries({
    top: "home", work: "projects", plans: "projects", contact: "services",
    worlds: "games", tools: "software", calgary: "software", pilots: "software",
    workflow: "project/invoice-match"
  }));
  const oldPromptRoutes = new Set(["collection", "creative", "prompts", "project/prompt-catalog", "project/retail-photo-brief"]);
  let previous = null;
  let frameObserver = null;

  function escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
  }

  function heading(title) {
    return '<h1 id="page-title" tabindex="-1">' + escape(title) + '</h1>';
  }

  function row(project) {
    return '<a class="software-row" href="#project/' + project.id + '"><span class="row-name">' + escape(project.title)
      + '</span><span class="row-desc">' + escape(project.summary) + '</span><span aria-hidden="true">→</span></a>';
  }

  function listing(section) {
    const items = projects.filter(project => project.categories.includes(section.id));
    if (section.id === "games") {
      const cards = items.filter(project => project.image).map(project => window.projectCards.card(project));
      const storeLinks = items.filter(project => !project.image).map(row);
      return '<div class="card-grid">' + cards.join("") + '</div>' + storeLinks.join("");
    }
    return '<div class="software-index">' + items.map(row).join("") + '</div>';
  }

  function directory(id) {
    const all = {id: "projects", title: "All work"};
    const selected = sections.get(id) || all;
    const tabs = [all, ...categories].map(section =>
      '<a href="#' + section.id + '"' + (section.id === id ? ' aria-current="page"' : '') + '>' + escape(section.title) + '</a>'
    ).join("");
    const content = id === "projects"
      ? [sections.get("software"), sections.get("games")].map(section =>
          '<section class="archive-section"><h2>' + escape(section.title) + '</h2>' + listing(section) + '</section>'
        ).join("")
      : listing(selected);
    view.innerHTML = '<section class="directory"><header class="directory-head">' + heading(selected.title)
      + '</header><nav class="collections" aria-label="Work categories">' + tabs + '</nav>' + content + '</section>';
    return selected.title;
  }

  function appUrl(project, mode) {
    const url = new URL(project.link, location.href);
    if (["localhost", "127.0.0.1"].includes(location.hostname) && url.hostname === "henryshi11.github.io") {
      url.host = location.host;
      url.protocol = location.protocol;
    }
    if (project.categories.includes("software")) url.searchParams.set(mode, "1");
    return url.href;
  }

  function fitEmbeddedTool(frame) {
    let root;
    try {
      root = frame.contentDocument?.querySelector(".bench-main, .recap-main");
    } catch {
      return;
    }
    if (!root || !frame.isConnected || !window.ResizeObserver) return;
    frameObserver = new ResizeObserver(() => {
      const height = Math.ceil(root.getBoundingClientRect().height + 18);
      if (height > 18 && frame.isConnected) frame.style.height = height + "px";
    });
    frameObserver.observe(root);
  }

  function detail(project) {
    const section = sections.get(project.categories[0]);
    const tool = section.id === "software";
    const onStore = project.stage === "ios";
    const live = onStore ? "" : '<div class="live' + (tool ? ' tool-live' : '') + '"><iframe title="'
      + escape(project.title) + '" allow="autoplay; fullscreen" allowfullscreen></iframe></div>';
    const download = project.download ? '<a class="sub-link" href="' + escape(project.download) + '">Download wallpaper source (.zip) ↓</a>' : "";
    const preview = project.video ? '<details class="more"><summary>Watch gameplay</summary><video controls playsinline preload="none" poster="'
      + escape(project.image) + '" src="' + escape(project.video) + '"></video></details>' : "";
    view.innerHTML = '<nav class="crumb" aria-label="Breadcrumb"><a href="#projects">Work</a> / <a href="#'
      + section.id + '">' + escape(section.title) + '</a></nav><article><header class="detail-head">' + heading(project.title)
      + '</header><p class="project-lead">' + escape(project.summary) + '</p><div class="actions project-actions"><a class="text-link" href="'
      + escape(appUrl(project, "standalone")) + '" target="_blank" rel="noopener">' + escape(project.action)
      + ' ↗</a>' + download + '</div>' + live + preview + '</article>';
    const frame = view.querySelector("iframe");
    if (frame) {
      if (tool) frame.addEventListener("load", () => fitEmbeddedTool(frame), {once:true});
      frame.src = appUrl(project, "embed");
    }
    const video = view.querySelector("video");
    if (video) video.closest("details").addEventListener("toggle", event => {
      if (!event.currentTarget.open) video.pause();
    });
    return project.title;
  }

  function profile(id) {
    if (id === "about") {
      view.innerHTML = '<article class="profile">' + heading("About me")
        + '<p>I’m Henry Shi, a software developer in Calgary. I studied computer science at the University of Lethbridge.</p>'
        + '<a class="text-link" href="#services">Contact me →</a></article>';
      return "About";
    }
    view.innerHTML = '<article class="profile">' + heading("Get in touch")
      + '<p>I’m open to software development roles in Calgary and custom website projects. I can take a site from design through development and deployment.</p>'
      + '<a class="action" href="' + inquiry + '">Send an inquiry ↗</a></article>';
    return "Contact";
  }

  function route() {
    const raw = location.hash.slice(1) || "home";
    if (oldPromptRoutes.has(raw) || raw.startsWith("prompts/")) {
      location.replace("./resources/prompts/");
      return;
    }
    frameObserver?.disconnect();
    frameObserver = null;
    window.projectCards.onRoute();
    const path = aliases.get(raw) || raw;
    const [id, part] = path.split("/");
    const isHome = id === "home";
    home.hidden = !isHome;
    view.hidden = isHome;
    document.body.classList.toggle("at-home", isHome);
    let title = "";
    if (isHome) view.replaceChildren();
    else if (id === "projects" || sections.has(id)) title = directory(id);
    else if (id === "project" && byId.has(part)) title = detail(byId.get(part));
    else if (id === "about" || id === "services") title = profile(id);
    else {
      title = "Page unavailable";
      view.innerHTML = heading(title) + '<p class="empty"><a class="action" href="#projects">Browse current work</a></p>';
    }
    document.title = isHome ? "Henry Shi · Software developer in Calgary" : title + " · Henry Shi";
    const active = (id === "project" || sections.has(id)) ? "projects" : id;
    for (const link of document.querySelectorAll(".masthead nav a")) {
      if (link.hash === "#" + active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    if (previous !== null && previous !== path) {
      const back = history.state?.cardReturn;
      const candidate = previous.startsWith("project/") && back?.route === location.hash
        ? [...(isHome ? home : view).querySelectorAll("a[data-project]")].find(a => a.dataset.project === back.project)
        : null;
      if (candidate) {
        candidate.focus({preventScroll:true});
        window.scrollTo(0, back.y);
      } else {
        (isHome ? document.querySelector("#home-name") : view.querySelector("h1"))?.focus({preventScroll:true});
        window.scrollTo(0, 0);
      }
    }
    previous = path;
  }

  for (const slot of home.querySelectorAll("[data-home-card]")) {
    const project = byId.get(slot.dataset.homeCard);
    if (project) slot.innerHTML = window.projectCards.card(project, true);
  }
  window.projectCards.bind(document.querySelector("main"), byId);
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("main").focus();
  });
  window.addEventListener("hashchange", route);
  route();
})();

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
    software: "projects", tools: "projects", calgary: "projects", pilots: "projects"
  }));
  const oldGalleryRoutes = new Set(["creative", "prompts/scenes", "prompts/comics", "prompts/interactive"]);
  const oldPromptRoutes = new Set(["collection", "prompts", "project/prompt-catalog", "project/retail-photo-brief"]);
  const oldToolRoutes = new Map([
    ["project/demo-recap", "./demo-recap.html?standalone=1"],
    ["project/invoice-match", "./workbench.html?tool=invoice-match&standalone=1"],
    ["workflow", "./workbench.html?tool=invoice-match&standalone=1"]
  ]);
  let previous = null;

  function escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
  }

  function heading(title) {
    return '<h1 id="page-title" tabindex="-1">' + escape(title) + '</h1>';
  }

  function listing(section) {
    const cards = projects
      .filter(project => project.categories.includes(section.id))
      .map(project => window.projectCards.card(project));
    return '<div class="card-grid">' + cards.join("") + '</div>';
  }

  function directory(id) {
    const all = {id: "projects", title: "All work"};
    const selected = sections.get(id) || all;
    const tabs = [all, ...categories].map(section =>
      '<a href="#' + section.id + '"' + (section.id === id ? ' aria-current="page"' : '') + '>' + escape(section.title) + '</a>'
    ).join("");
    const content = id === "projects"
      ? categories.map(section =>
          '<section class="archive-section"><h2>' + escape(section.title) + '</h2>' + listing(section) + '</section>'
        ).join("")
      : listing(selected);
    view.innerHTML = '<section class="directory"><header class="directory-head">' + heading(selected.title)
      + '</header><nav class="collections" aria-label="Work categories">' + tabs + '</nav>' + content + '</section>';
    return selected.title;
  }

  function appUrl(project) {
    const url = new URL(project.link, location.href);
    if (["localhost", "127.0.0.1"].includes(location.hostname) && url.hostname === "henryshi11.github.io") {
      url.host = location.host;
      url.protocol = location.protocol;
    }
    return url.href;
  }

  function detail(project) {
    const section = sections.get(project.categories[0]);
    const onStore = project.stage === "ios";
    const launch = appUrl(project);
    const live = onStore ? '<figure class="tower-poster"><img alt="Stacked defenders balancing above the meadow" src="./assets/covers/teris.webp"><figcaption><h2>How tall can you build?</h2><p>Each piece is both a defender and a support. Match two to upgrade, or shore up a leaning tower before the next wave arrives.</p><p>Available on iPhone.</p></figcaption></figure>' : '<div class="live"><iframe title="'
      + escape(project.title) + '" allow="autoplay; fullscreen" allowfullscreen></iframe></div>';
    const alternate = project.alternate ? '<a class="text-link" href="' + escape(project.alternate.link)
      + '" lang="' + escape(project.alternate.lang) + '" target="_blank" rel="noopener">' + escape(project.alternate.label) + ' ↗</a>' : "";
    const download = project.download ? '<a class="sub-link" href="' + escape(project.download) + '">Download wallpaper source (.zip) ↓</a>' : "";
    const preview = project.video ? '<details class="more"><summary>' + escape(project.previewTitle || 'Watch the cape in motion') + '</summary><video controls muted loop playsinline preload="none" aria-label="' + escape(project.title) + ' gameplay preview" poster="'
      + escape(project.gameplayPoster) + '" src="' + escape(project.video) + '"></video>'
      + (project.originalRide ? '<a class="sub-link" href="' + escape(project.originalRide) + '" target="_blank" rel="noopener">Watch the original ride ↗</a>' : "")
      + '</details>' : "";
    view.innerHTML = '<nav class="crumb" aria-label="Breadcrumb"><a href="#projects">Work</a> / <a href="#'
      + section.id + '">' + escape(section.title) + '</a></nav><article><header class="detail-head">' + heading(project.title)
      + '</header><p class="project-lead">' + escape(project.summary) + '</p><div class="actions project-actions"><a class="text-link" href="'
      + escape(launch) + '" target="_blank" rel="noopener">' + escape(project.action)
      + ' ↗</a>' + alternate + download + '</div>' + live + preview + '</article>';
    if (project.id === 'livingpond') view.querySelector('.project-actions').insertAdjacentHTML('beforeend', '<a class="text-link" href="./lotus-pond/livingpond-wallpaper.zip" download>Installable wallpaper ↓</a>');
    view.querySelector('.project-actions .text-link').classList.add('action');
    const frame = view.querySelector("iframe");
    if (frame) frame.src = launch;
    const video = view.querySelector("video");
    if (video) video.closest("details").addEventListener("toggle", event => {
      if (!event.currentTarget.open) video.pause();
      else if (!matchMedia("(prefers-reduced-motion: reduce)").matches) video.play().catch(() => {});
    });
    const i = projects.indexOf(project);
    const next = projects[(i + 1) % projects.length];
    view.insertAdjacentHTML('beforeend','<nav class="step-work"><a href="#projects">← All work</a><a href="#project/'+next.id+'">Next · '+escape(next.title)+' →</a></nav>');
    return project.title;
  }

  function profile(id) {
    if (id === "about") {
      view.innerHTML = '<article class="profile">' + heading("About me")
        + '<p>I’m Henry Shi, a software developer in Calgary. I studied computer science at the University of Lethbridge. I like building places you can explore at your own pace, from a quiet koi pond to the streets of a Song dynasty city.</p><p><a href="#worlds">Explore my worlds →</a> &nbsp; <a href="https://github.com/Henryshi11">GitHub ↗</a></p>'
        + '<a class="text-link" href="#services">Contact me →</a></article>';
      return "About";
    }
    view.innerHTML = '<article class="profile">' + heading("Get in touch")
      + '<p>I’m open to software development roles in Calgary and custom website projects. I can take a site from design through development and deployment.</p>'
      + '<a class="action" href="' + inquiry + '">Send an inquiry ↗</a></article>';
    return "Contact";
  }

  function route() {
    document.querySelector(".brief-shell").hidden = Boolean(location.hash && !["#top","#home"].includes(location.hash));
    const raw = location.hash.slice(1) || "home";
    if (oldGalleryRoutes.has(raw)) {
      location.replace("/ui-gallery/");
      return;
    }
    if (oldPromptRoutes.has(raw) || raw.startsWith("prompts/")) {
      location.replace("./resources/prompts/");
      return;
    }
    if (oldToolRoutes.has(raw)) {
      location.replace(oldToolRoutes.get(raw));
      return;
    }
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
        candidate.scrollIntoView({block:"nearest",inline:"nearest"});
        window.scrollTo(0, back.y);
      } else {
        (isHome ? document.querySelector("#home-name") : view.querySelector("h1"))?.focus({preventScroll:true});
        window.scrollTo(0, 0);
      }
    }
    previous = path;
  }

  window.projectCards.bind(document.querySelector("main"), byId);
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("main").focus();
  });
  window.addEventListener("hashchange", route);
  route();
})();

(() => {
  "use strict";
  const { categories, projects, stages } = window.northspokeCatalog;
  const categoriesById = new Map(categories.map(category => [category.id, category]));
  const projectsById = new Map(projects.map(project => [project.id, project]));
  const directories = new Map([
    ["projects", { title: "All projects", description: "Browse working tools, released games, reusable prompts and proposed projects." }],
    ...categories.map(category => [category.id, category]),
    ["plans", { title: "Project plans", description: "Each brief names the audience, a first deliverable and a small test. These proposals are open for exploration." }]
  ]);
  const aliases = { collection: "creative", workflow: "project/invoice-match", top: "home" };
  const inquiryUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf6fE7ewIV0V7RTPpSQfI7HcpCGQrVLHRB1SHDPEezyTbsoKw/viewform";
  const home = document.getElementById("home");
  const view = document.getElementById("route-view");
  const about = document.getElementById("about");
  const main = document.getElementById("main");
  const searchTerms = new Map();
  let currentDirectory = "";
  let previousRoute = "";
  let firstRender = true;

  function escapeHtml(value) {
    const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value).replace(/[&<>"']/g, character => escapes[character]);
  }

  function directoryEntries(id) {
    if (id === "projects") return projects;
    if (id === "plans") return projects.filter(project => project.stage === "plan");
    return projects.filter(project => project.categories.includes(id));
  }

  function stageLabel(project) {
    const className = project.stage === "plan" ? "phase" : "phase available";
    return '<span class="' + className + '">' + escapeHtml(stages[project.stage]) + '</span>';
  }

  function projectCard(project) {
    let action = "View game";
    if (project.stage === "plan") action = "Read project plan";
    if (project.stage === "prompt") action = "Open prompt";
    if (project.stage === "tool") action = "View tool";
    return `<a class="entry" href="#project/${project.id}">
      <div class="entry-head"><span class="meta">${escapeHtml(categoriesById.get(project.categories[0]).title)}</span>${stageLabel(project)}</div>
      <h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p>
      <span class="entry-action">${action} <span aria-hidden="true">→</span></span></a>`;
  }

  function initHome() {
    const secondary = categories.map(category => category.id).filter(id => id !== "calgary" && id !== "games");
    document.getElementById("other-gates").innerHTML = [...secondary, "plans"].map(id => {
      const label = id === "plans" ? "briefs" : "entries";
      return `<a class="small-gate" href="#${id}"><span><strong>${escapeHtml(directories.get(id).title)}</strong>
        <small>${directoryEntries(id).length} ${label}</small></span><span class="round-arrow" aria-hidden="true">→</span></a>`;
    }).join("");
    const picks = ["photon-maze", "retail-photo-brief"];
    document.getElementById("featured-list").innerHTML = picks.map(id => projectCard(projectsById.get(id))).join("");
    document.getElementById("featured").hidden = false;
  }

  function breadcrumb(parts = []) {
    const links = ['<a href="#home">Studio index</a>', ...parts.map(([id, title]) => '<a href="#' + escapeHtml(id) + '">' + escapeHtml(title) + '</a>')];
    return '<nav class="backline" aria-label="Breadcrumb">' + links.join('<span aria-hidden="true">/</span>') + '</nav>';
  }

  function updateResults(directory, query) {
    const words = query.trim().toLocaleLowerCase("en").split(/\s+/).filter(Boolean);
    const matches = directoryEntries(directory).filter(project => {
      const categoryNames = project.categories.map(id => categoriesById.get(id).title);
      const text = [project.title, project.summary, project.audience, stages[project.stage], ...categoryNames].join(" ").toLocaleLowerCase("en");
      return words.every(word => text.includes(word));
    });
    document.getElementById("result-count").textContent = matches.length + (matches.length === 1 ? " entry" : " entries");
    document.getElementById("listing").innerHTML = matches.length
      ? matches.map(projectCard).join("")
      : '<p class="empty">No matching projects. Try a shorter search or choose another collection.</p>';
  }

  function renderDirectory(id) {
    const directory = directories.get(id);
    const tabs = Array.from(directories, ([key, info]) => {
      const current = key === id ? ' aria-current="page"' : "";
      return '<a class="chip" href="#' + key + '"' + current + '>' + escapeHtml(info.title) + '</a>';
    }).join("");
    view.innerHTML = breadcrumb() + `<section aria-labelledby="page-title"><header class="view-header">
      <p class="kicker">Studio directory</p><h1 id="page-title" tabindex="-1">${escapeHtml(directory.title)}</h1><p class="view-intro">${escapeHtml(directory.description)}</p>
      </header><nav class="chipbar" aria-label="Collections">${tabs}</nav>
      <div class="results-head"><label class="search" for="filter-projects">Search this collection
        <input id="filter-projects" type="search" placeholder="Project or keyword" autocomplete="off"></label>
        <p class="count" id="result-count" role="status"></p></div>
      <div class="entry-list" id="listing"></div></section>`;
    const field = document.getElementById("filter-projects");
    field.value = searchTerms.get(id) || "";
    updateResults(id, field.value);
    field.addEventListener("input", () => {
      searchTerms.set(id, field.value);
      updateResults(id, field.value);
    });
  }

  function note(title, body) {
    return '<div class="note"><h2>' + title + '</h2><p>' + escapeHtml(body) + '</p></div>';
  }

  function inquiryPanel() {
    return `<aside class="inquiry-panel"><h2>Tell me about your project</h2>
      <p>A few lines about what you want to build and the best email for a reply are enough. An existing site or a target date is helpful if you have one.</p>
      <a class="primary" href="${inquiryUrl}">Send a project inquiry <span aria-hidden="true">↗</span></a>
      <small>Opens the studio’s inquiry form.</small></aside>`;
  }

  function renderServices() {
    view.innerHTML = breadcrumb() + `<article>
      <header class="detail-header"><p class="kicker">Work with me · Calgary &amp; remote</p>
      <h1 id="page-title" tabindex="-1">Custom websites, from design to launch.</h1>
      <p class="detail-summary">I’m Henry. I design and develop websites for small businesses, independent professionals and creators. You can come to me with a rough idea, an existing site to improve, or a specific part of a project that needs a developer.</p></header>
      <div class="detail-layout"><section class="notes" aria-label="Website services">
      ${note("Design", "We work out who the site is for, what visitors should be able to do and which pages it needs. I turn that into a layout you can review before development.")}
      ${note("Development", "I build responsive business sites, portfolios and landing pages, and can add forms, searchable directories or interactive features where they serve the project.")}
      ${note("Launch & handover", "I can handle deployment, connect a domain you own and check the live site on desktop and mobile. We agree on how you’ll update it after launch.")}
      ${note("Other software", "For a small web app, a workflow tool, a prototype or an unusual idea, tell me what you want to achieve. I’ll review the scope with you.")}
      </section>${inquiryPanel()}</div></article>`;
  }

  function samplePanel(project) {
    if (!project.sample) return "";
    const heading = project.stage === "prompt" ? "Original prompt" : "Pilot worksheet";
    return `<section class="sample"><h2>${heading}</h2><pre id="sample-text">${escapeHtml(project.sample)}</pre>
      <button class="copy" id="copy-sample" type="button">${escapeHtml(project.sampleTitle)}</button>
      <span class="copy-status" id="copy-status" role="status"></span></section>`;
  }

  async function copySample() {
    const sample = document.getElementById("sample-text");
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(sample.textContent);
      status.textContent = "Copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(sample);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Text selected. Use your device’s Copy command.";
    }
  }

  function renderProject(project, from) {
    const isPlan = project.stage === "plan";
    const collectionIds = isPlan ? [...project.categories, "plans"] : project.categories;
    const links = collectionIds.map(id => '<a href="#' + id + '">' + escapeHtml(directories.get(id).title) + '</a>').join("");
    const noteHeading = isPlan ? "First deliverable" : "Inside the project";
    const launch = project.link ? '<div class="detail-links"><a class="primary" href="' + escapeHtml(project.link) + '">' + escapeHtml(project.action) + ' ↗</a></div>' : "";
    const trailer = project.video ? `<details class="trailer"><summary>Watch AurelRide gameplay</summary>
      <video controls playsinline preload="none" poster="${escapeHtml(project.image)}" aria-label="AurelRide gameplay preview" src="${escapeHtml(project.video)}"></video></details>` : "";
    view.innerHTML = breadcrumb([[from, directories.get(from).title]]) + `<article>
      <header class="detail-header">${stageLabel(project)}<h1 id="page-title" tabindex="-1">${escapeHtml(project.title)}</h1>
      <p class="detail-summary">${escapeHtml(project.summary)}</p>${launch}</header>
      <div class="detail-layout"><div><div class="notes">${note("Who it’s for", project.audience)}${note(noteHeading, project.deliverable)}${project.test ? note("First test", project.test) : ""}</div>
      ${samplePanel(project)}${trailer}</div>
      <aside class="related"><h2>Filed under</h2>${links}<a class="project-inquiry" href="#services">Discuss a project like this →</a></aside></div></article>`;
    if (project.sample) document.getElementById("copy-sample").addEventListener("click", copySample);
    const preview = view.querySelector("details.trailer");
    if (preview) preview.addEventListener("toggle", () => {
      if (!preview.open) preview.querySelector("video").pause();
    });
  }

  function renderRoute() {
    const fragment = location.hash.slice(1);
    const route = Object.hasOwn(aliases, fragment) ? aliases[fragment] : fragment || "home";
    const project = route.startsWith("project/") ? projectsById.get(route.slice(8)) : null;
    const directory = directories.has(route) ? route : "";
    home.hidden = route !== "home";
    view.hidden = route === "home";
    about.hidden = route !== "home";
    document.querySelectorAll(".mast nav a").forEach(link => {
      if (link.hash === "#" + route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    let title = "Studio Index";
    let focus = document.getElementById("index-title");
    if (directory) {
      currentDirectory = directory;
      renderDirectory(directory);
      title = directories.get(directory).title;
      focus = document.getElementById("page-title");
    } else if (project) {
      const validOrigin = currentDirectory && directoryEntries(currentDirectory).includes(project);
      const from = validOrigin ? currentDirectory : project.categories[0];
      renderProject(project, from);
      title = project.title;
      focus = document.getElementById("page-title");
    } else if (route === "services" || route === "contact") {
      renderServices();
      title = "Custom websites & project inquiries";
      focus = document.getElementById("page-title");
    } else if (route === "about") {
      view.innerHTML = breadcrumb() + `<article><header class="detail-header"><p class="kicker">About the developer</p><h1 id="page-title" tabindex="-1">Henry Shi</h1><p class="detail-summary">I’m an independent software developer based in Calgary, Alberta. I draw on computer science, mathematics and hands-on retail experience to build websites, practical tools and interactive games.</p></header>
        <div class="detail-layout"><section class="notes" aria-label="About Henry">
        ${note("Local experience", "Working in grocery retail gave me a close look at the records, handovers and small decisions that keep a shift running. Those observations shape the Calgary Local collection.")}
        ${note("Interactive work", "I also build games. AurelRide explores how a landscape feels in motion, and Photon Maze turns the geometry of a light path into a puzzle you can play.")}
        <div class="detail-links"><a class="primary" href="#games">Explore the games →</a><a href="#services">Website services</a></div></section>${inquiryPanel()}</div></article>`;
      title = "About the studio";
      focus = document.getElementById("page-title");
    } else if (route === "home") {
      view.replaceChildren();
      currentDirectory = "";
    } else {
      view.innerHTML = breadcrumb() + '<header class="view-header"><h1 id="page-title" tabindex="-1">Page not found</h1><p class="view-intro">Return to the studio index or <a href="#projects">browse all projects</a>.</p></header>';
      title = "Page not found";
      focus = document.getElementById("page-title");
    }
    document.title = title + " — Northspoke Works";
    if (!firstRender && previousRoute !== route && focus) {
      focus.setAttribute("tabindex", "-1");
      focus.focus({ preventScroll: true });
    }
    if (!firstRender || fragment) window.scrollTo(0, 0);
    previousRoute = route;
    firstRender = false;
  }

  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });
  initHome();
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();

(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("site-navigation");
  function setMenu(expanded) {
    menu.setAttribute("aria-expanded", String(expanded));
    navigation.classList.toggle("expanded", expanded);
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  const root = document.getElementById("workspace");
  if (!root) return;
  const catalog = window.northspokeCatalog;
  const id = new URLSearchParams(location.search).get("tool");
  const project = catalog.projects.find(item => item.id === id && item.bundle);
  if (!project) {
    document.getElementById("title").textContent = "Choose a project";
    root.innerHTML = '<p><a href="./#projects">Browse the studio directory</a></p>';
    return;
  }
  const category = catalog.categories.find(item => item.id === project.categories[0]);
  document.title = project.title + " · Northspoke Works";
  document.getElementById("title").textContent = project.title;
  document.getElementById("description").textContent = project.summary;
  const back = document.getElementById("back");
  back.href = "./#" + category.id;
  back.textContent = "← " + category.title;
  document.getElementById("brief").href = "./#project/" + id;
  const contact = document.querySelector(".bench-contact");
  document.getElementById("contact-copy").textContent = project.categories.includes("calgary")
    ? "Tell me which report or task you’d like to improve. I’ll outline a custom version for your business."
    : "Tell me what you’d like to build, adapt or publish.";
  let topic = "I’d like to discuss a custom version of " + project.title + ".";
  if (project.pilot) {
    document.getElementById("contact-heading").textContent = project.pilot.title + " · CA$" + project.pilot.price + " pilot";
    document.getElementById("contact-copy").textContent = project.pilot.scope + " I’ll confirm the scope and price with you before I start.";
    document.getElementById("inquire").textContent = "Request a pilot quote";
    topic = "Please quote the " + project.pilot.title + " pilot (CA$" + project.pilot.price + " indicative). My business needs: ";
  }
  const inquiry = new URL("https://docs.google.com/forms/d/e/1FAIpQLSf6fE7ewIV0V7RTPpSQfI7HcpCGQrVLHRB1SHDPEezyTbsoKw/viewform");
  inquiry.search = new URLSearchParams({usp:"pp_url","entry.1595843785":topic});
  document.getElementById("inquire").href = inquiry.href;
  contact.hidden = false;
  window.studioTools = Object.create(null);
  const escapeChars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const ui = {
    esc: value => String(value ?? "").replace(/[&<>"']/g, c => escapeChars[c]),
    print: () => window.print(),
    async copy(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(String(text));
        return true;
      }
      const field = document.createElement("textarea");
      field.value = String(text);
      root.append(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      if (!ok) throw new Error("Clipboard unavailable");
      return true;
    },
    download(filename, text, mime = "text/plain;charset=utf-8") {
      const blob = text instanceof Blob ? text : new Blob([text], {type: mime});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    },
    save(key, obj) {
      try { localStorage.setItem("studio/" + id + "/" + key, JSON.stringify(obj)); return true; }
      catch { return false; }
    },
    load(key, fallback) {
      try { const raw = localStorage.getItem("studio/" + id + "/" + key); return raw === null ? fallback : JSON.parse(raw); }
      catch { return fallback; }
    }
  };
  function showFailure() {
    root.innerHTML = '<p>This project could not be opened. <a href="">Reload the workspace</a> or <a href="./#projects">choose another project</a>.</p>';
  }
  const script = document.createElement("script");
  const revision = project.bundle === "permit-tool" ? "nov29" : "work1";
  script.src = "./" + project.bundle + ".js?v=" + revision;
  script.onload = () => {
    try {
      root.replaceChildren();
      const start = window.studioTools[id];
      if (typeof start !== "function") throw Error("Project unavailable");
      start(root, ui);
    } catch (error) { console.error(error); showFailure(); }
  };
  script.onerror = showFailure;
  document.head.append(script);
})();

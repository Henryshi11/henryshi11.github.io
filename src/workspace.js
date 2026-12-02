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
  const params = new URLSearchParams(location.search);
  if (params.get("tool") === "snowboard") {
    const standalone = self !== parent || params.has("standalone");
    location.replace(standalone ? "./games/aurel-peak/index.html" : "./index.html#project/snowboard");
    return;
  }
  if (params.get("tool") === "livingpond") {
    location.replace(self === parent && !params.has("standalone") ? "./index.html#project/livingpond" : "https://henryshi11.github.io/lotus-pond/");
    return;
  }
  const wrapDirectLink = self === parent && !params.has("standalone") && !location.hash;
  if (wrapDirectLink && document.querySelector(".recap-main")) {
    location.replace("./index.html#project/demo-recap");
    return;
  }
  const root = document.getElementById("workspace");
  if (!root) return;
  const catalog = window.portfolioCatalog;
  const id = params.get("tool");
  const project = catalog.projects.find(item => item.id === id && item.bundle);
  if (!project) {
    document.getElementById("title").textContent = "Workspace unavailable";
    document.getElementById("brief").hidden = true;
    root.innerHTML = '<p><a href="./index.html#software">Browse software</a></p>';
    return;
  }
  if (wrapDirectLink) {
    location.replace("./index.html#project/" + project.id);
    return;
  }
  const category = catalog.categories.find(item => item.id === project.categories[0]);
  document.documentElement.dataset.collection = category.id;
  document.title = project.title + " · Henry Shi";
  document.getElementById("title").textContent = project.title;
  document.getElementById("description").textContent = project.summary;
  const back = document.getElementById("back");
  back.href = "./index.html#" + category.id;
  back.textContent = "← " + category.title;
  document.getElementById("brief").href = "./index.html#project/" + id;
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
    root.innerHTML = '<p>This project could not be opened. <a href="">Reload the workspace</a> or <a href="./index.html#projects">choose another project</a>.</p>';
  }
  const script = document.createElement("script");
  const revision = ["play-scenes", "prompt-scenes"].includes(project.bundle) ? "alpine1" : project.bundle === "permit-tool" ? "nov29" : "work1";
  script.src = "./src/workspaces/" + project.bundle + ".js?v=" + revision;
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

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
  const root = document.getElementById("workspace");
  if (!root) return;
  const id = params.get("tool");
  const brief = document.getElementById("brief");
  if (brief) brief.hidden = true;
  if (id !== "invoice-match") {
    document.getElementById("title").textContent = "Workspace unavailable";
    root.innerHTML = '<p><a href="./index.html#projects">Browse work</a></p>';
    return;
  }
  const title = "Invoice & Work-log Check";
  document.documentElement.dataset.collection = "software";
  document.title = title + " · Henry Shi";
  document.getElementById("title").textContent = title;
  document.getElementById("description").textContent = "Compare billed work with recorded visits and export the differences by job and date.";
  const back = document.getElementById("back");
  back.href = "./index.html#projects";
  back.textContent = "← Work";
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
  script.src = "./src/workspaces/commerce-tools.js?v=work1";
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

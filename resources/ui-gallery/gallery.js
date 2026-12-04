(() => {
  const families = [
    { name: "Everyday interfaces", styles: [
      ["porcelain", "Cupertino"], ["everyday", "Everyday Web"], ["fluent", "Fluent Desktop"],
      ["material", "Material"], ["nord", "Nordic"]
    ] },
    { name: "Editorial & print", styles: [
      ["swiss", "Swiss Grid"], ["broadsheet", "Broadsheet"], ["gallery", "Exhibition"],
      ["paperback", "Paperback"], ["bauhaus", "Bauhaus"]
    ] },
    { name: "Technical interfaces", styles: [
      ["terminal", "Terminal"], ["blueprint", "Blueprint"], ["telemetry", "Mission Control"],
      ["instrument", "Instrument Panel"], ["orbital", "Observatory"]
    ] },
    { name: "Expressive interfaces", styles: [
      ["brutalist", "Brutalist"], ["memphis", "Memphis"], ["arcade", "Arcade"],
      ["deco", "Art Deco"], ["botanical", "Botanical"]
    ] }
  ];
  const styles = families.flatMap(family => family.styles.map(([id, name]) => ({ id, name, family: family.name })));
  const preview = {
    aurelride: { name: "AurelRide", kind: "Interactive world", image: "covers/aurelride-wide.webp", alt: "A red-scarved cyclist rides under cherry blossoms below a hilltop fortress." },
    livingpond: { name: "LivingPond", kind: "Interactive wallpaper", image: "covers/livingpond.webp", alt: "An orange-and-white koi swims between lotus leaves in sunlit water." },
    snowboard: { name: "Aurel Peak", kind: "Browser game", image: "covers/snowboard.webp", alt: "A snowboarder carves through powder beneath a snow-covered stone arch." }
  };
  const projectList = window.portfolioCatalog?.projects || [];
  const siteRoot = new URL("../../", location.href);
  const root = document.documentElement;
  const title = document.getElementById("style-name");
  const position = document.getElementById("position");
  const groupList = document.getElementById("style-groups");
  const index = document.getElementById("style-index");
  const picker = document.getElementById("picker");
  const browse = document.querySelector(".browse");
  const indexHome = document.createComment("style index");
  index.before(indexHome);
  const workButtons = Array.from(document.querySelectorAll(".work-entry"));
  const tiles = new Map();
  let current;

  function urlFor(id) {
    const url = new URL(location.href);
    url.searchParams.set("style", id);
    url.hash = "";
    return url;
  }

  function makeTile(id, name) {
    const link = document.createElement("a");
    link.className = "style-tile";
    link.dataset.style = id;
    link.href = urlFor(id).href;
    const miniature = document.createElement("span");
    miniature.className = "miniature";
    miniature.dataset.skin = id;
    miniature.setAttribute("aria-hidden", "true");
    for (const cell of ["r", "v", "s"]) {
      const part = document.createElement("i");
      part.className = "mini-" + cell;
      miniature.append(part);
    }
    const label = document.createElement("span");
    label.className = "tile-label";
    label.textContent = name;
    link.append(miniature, label);
    tiles.set(id, link);
    return link;
  }

  for (const family of families) {
    const group = document.createElement("section");
    group.className = "style-group";
    const label = document.createElement("h3");
    label.textContent = family.name;
    const list = document.createElement("div");
    list.className = "tile-list";
    for (const [id, name] of family.styles) list.append(makeTile(id, name));
    group.append(label, list);
    groupList.append(group);
  }

  function showStyle(style, announce = false) {
    current = styles.indexOf(style);
    root.dataset.skin = style.id;
    title.textContent = style.name;
    document.getElementById("style-family").textContent = style.family;
    position.textContent = String(current + 1).padStart(2, "0") + " / " + styles.length;
    document.title = style.name + " · UI Gallery · Henry Shi";
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--paper").trim();
    for (const [id, tile] of tiles) {
      if (id === style.id) tile.setAttribute("aria-current", "true");
      else tile.removeAttribute("aria-current");
    }
    if (announce) document.getElementById("status").textContent = style.name + ", style " + (current + 1) + " of " + styles.length;
  }

  function readStyle() {
    const requested = new URL(location.href).searchParams.get("style");
    showStyle(styles.find(style => style.id === requested) || styles[0]);
  }

  function select(style, fromIndex = false) {
    if (picker.open) picker.close();
    const url = urlFor(style.id);
    if (url.href !== location.href) history.pushState(null, "", url);
    showStyle(style, true);
    if (fromIndex) {
      title.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  if (typeof picker.showModal === "function") {
    browse.setAttribute("aria-haspopup", "dialog");
    browse.setAttribute("aria-controls", "picker");
    browse.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      picker.append(index);
      picker.showModal();
      picker.scrollTop = 0;
      document.getElementById("index-name").focus({ preventScroll: true });
    });
    picker.addEventListener("close", () => indexHome.after(index));
    picker.querySelector(".picker-close").addEventListener("click", () => picker.close());
    picker.addEventListener("click", event => {
      if (event.target !== picker) return;
      const bounds = picker.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) picker.close();
    });
  }

  groupList.addEventListener("click", event => {
    const tile = event.target.closest(".style-tile");
    if (!tile || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(styles.find(style => style.id === tile.dataset.style), true);
  });
  document.getElementById("prev-style").addEventListener("click", () => select(styles[(current + styles.length - 1) % styles.length]));
  document.getElementById("next-style").addEventListener("click", () => select(styles[(current + 1) % styles.length]));
  window.addEventListener("popstate", readStyle);
  readStyle();

  for (const button of workButtons) {
    button.addEventListener("click", () => {
      const id = button.dataset.work;
      const project = projectList.find(item => item.id === id);
      if (!project) return;
      for (const item of workButtons) item.setAttribute("aria-pressed", String(item === button));
      const view = preview[id];
      const art = document.getElementById("project-art");
      art.alt = view.alt;
      art.src = new URL("assets/" + view.image, siteRoot).href;
      document.getElementById("project-kind").textContent = view.kind;
      document.getElementById("project-name").textContent = view.name;
      document.getElementById("project-summary").textContent = project.summary;
      const link = document.getElementById("project-link");
      link.href = new URL(project.link, siteRoot).href;
      link.firstElementChild.textContent = project.action;
      document.getElementById("status").textContent = "Showing " + view.name;
    });
  }
})();

(() => {
  const families = { native: "Everyday", editorial: "Editorial", systems: "Technical", expressive: "Expressive" };
  const catalogue = [
    ["porcelain", "Cupertino", "native"], ["blueprint", "Blueprint", "systems"], ["broadsheet", "Broadsheet", "editorial"],
    ["deco", "Art Deco", "expressive"], ["material", "Material", "native"], ["swiss", "Swiss Grid", "editorial"],
    ["orbital", "Observatory", "systems"], ["memphis", "Memphis", "expressive"], ["everyday", "Everyday Web", "native"],
    ["paperback", "Paperback", "editorial"], ["terminal", "Terminal", "systems"], ["brutalist", "Brutalist", "expressive"],
    ["fluent", "Fluent Desktop", "native"], ["bauhaus", "Bauhaus", "editorial"], ["instrument", "Instrument Panel", "systems"],
    ["arcade", "Arcade", "expressive"], ["nord", "Nordic", "native"], ["gallery", "Exhibition", "editorial"],
    ["telemetry", "Mission Control", "systems"], ["botanical", "Botanical", "expressive"]
  ].map(([id, name, family]) => ({ id, name, family, ...window.uiSpecimens[id] }));
  const byId = new Map(catalogue.map(style => [style.id, style]));
  const by = id => document.getElementById(id);
  const index = by("style-index"), detail = by("detail"), picker = by("picker");
  const filters = index.querySelector(".filters"), list = by("style-groups");
  const anchor = document.createComment("gallery index");
  index.before(anchor);
  let active, unmount, filter = "all";

  function pageURL(id) {
    const url = new URL("./", location.href);
    if (id) url.searchParams.set("style", id);
    return url;
  }

  const previewWidth = 720;
  function sizePreview(frame) {
    if (!frame.clientWidth) return;
    const sample = frame.firstElementChild;
    const gap = frame.clientWidth < 180 ? 8 : 12;
    const scale = Math.min((frame.clientWidth - 2 * gap) / previewWidth, (frame.clientHeight - 2 * gap) / sample.offsetHeight);
    sample.style.setProperty("--preview-scale", String(scale));
  }
  const observer = new ResizeObserver(entries => {
    for (const entry of entries) sizePreview(entry.target);
  });

  function makeCard(style) {
    const card = document.createElement("article");
    card.className = "style-card";
    card.dataset.family = style.family;
    const frame = document.createElement("div");
    frame.className = "thumbnail";
    frame.dataset.skin = style.id;
    frame.inert = true;
    frame.setAttribute("aria-hidden", "true");
    const thumbnail = document.createElement("div");
    thumbnail.className = "sample snapshot";
    thumbnail.dataset.example = style.id;
    thumbnail.innerHTML = style.html;
    frame.append(thumbnail);
    const caption = document.createElement("div");
    caption.className = "card-caption";
    const link = document.createElement("a");
    link.className = "style-tile";
    link.href = pageURL(style.id).href;
    link.dataset.style = style.id;
    link.textContent = style.name;
    const subject = document.createElement("span");
    subject.className = "card-subject";
    subject.textContent = style.title;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "card-copy";
    copy.dataset.copy = style.id;
    copy.setAttribute("aria-label", "Copy " + style.name + " design prompt");
    copy.title = "Copy prompt";
    copy.innerHTML = '<span class="copy-glyph" aria-hidden="true"></span>';
    caption.append(link, subject, copy);
    card.append(frame, caption);
    observer.observe(frame);
    return card;
  }
  list.append(...catalogue.map(makeCard));

  function setFilter(value) {
    filter = value;
    for (const b of filters.children) b.setAttribute("aria-pressed", String(b.dataset.filter === value));
    for (const card of list.children) card.hidden = value !== "all" && card.dataset.family !== value;
    const count = catalogue.filter(item => value === "all" || item.family === value).length;
    index.querySelector(".index-count").textContent = count + " interfaces";
  }
  for (const [id, name] of Object.entries({ all: "All styles", ...families })) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.filter = id;
    button.textContent = name;
    button.addEventListener("click", () => setFilter(id));
    filters.append(button);
  }
  setFilter(filter);

  function restoreIndex() {
    if (index.parentElement === picker) anchor.after(index);
    index.hidden = Boolean(active);
  }
  function dismissPicker() {
    if (picker.open) picker.close();
    restoreIndex();
  }
  function render(focus = false) {
    dismissPicker();
    const style = byId.get(new URL(location.href).searchParams.get("style"));
    if (unmount) unmount();
    unmount = null;
    active = style;
    index.hidden = Boolean(style);
    detail.hidden = !style;
    by("stage").replaceChildren();
    const root = document.documentElement;
    if (!style) {
      delete root.dataset.skin;
      delete root.dataset.family;
      document.title = "UI Gallery · Henry Shi";
    } else {
      root.dataset.skin = style.id;
      root.dataset.family = style.family;
      document.title = style.name + " · UI Gallery · Henry Shi";
      by("style-name").textContent = style.name;
      by("style-family").textContent = families[style.family];
      by("demo-title").textContent = style.title;
      by("position").textContent = (catalogue.indexOf(style) + 1) + " / " + catalogue.length;
      by("prompt-text").textContent = style.prompt;
      detail.querySelector("details").open = false;
      clearCopied(by("copy-prompt"));
      const specimen = document.createElement("div");
      specimen.className = "sample";
      specimen.id = "specimen-host";
      specimen.dataset.example = style.id;
      specimen.setAttribute("role", "region");
      specimen.setAttribute("aria-label", style.title);
      specimen.innerHTML = style.html;
      by("stage").append(specimen);
      const headings = specimen.querySelectorAll("h1,h2,h3,h4,header strong,header b");
      by("demo-title").hidden = Array.from(headings).some(heading =>
        heading.textContent.trim().toLowerCase() === style.title.toLowerCase());
      unmount = style.mount(specimen);
    }
    for (const tile of list.querySelectorAll(".style-tile")) {
      if (tile.dataset.style === style?.id) tile.setAttribute("aria-current", "true");
      else tile.removeAttribute("aria-current");
    }
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--paper").trim();
    if (focus) (style ? by("style-name") : by("index-name")).focus({ preventScroll: true });
  }
  function navigate(id) {
    const url = pageURL(id);
    if (url.href !== location.href) history.pushState(null, "", url);
    render(true);
    window.scrollTo(0, 0);
  }
  function step(delta) {
    const n = (catalogue.indexOf(active) + delta + catalogue.length) % catalogue.length;
    navigate(catalogue[n].id);
  }
  const ordinaryClick = event => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  list.addEventListener("click", event => {
    const copy = event.target.closest("[data-copy]");
    if (copy) { copyPrompt(byId.get(copy.dataset.copy), copy); return; }
    const tile = event.target.closest(".style-tile");
    if (tile && ordinaryClick(event)) { event.preventDefault(); navigate(tile.dataset.style); }
  });
  detail.querySelector(".back-gallery").addEventListener("click", event => {
    if (ordinaryClick(event)) { event.preventDefault(); navigate(); }
  });
  by("prev-style").addEventListener("click", () => step(-1));
  by("next-style").addEventListener("click", () => step(1));
  detail.querySelector(".browse").addEventListener("click", () => {
    if (!picker.showModal) { navigate(); return; }
    setFilter("all");
    picker.append(index);
    index.hidden = false;
    picker.showModal();
    picker.scrollTop = 0;
    by("index-name").focus({ preventScroll: true });
  });
  picker.querySelector(".picker-close").addEventListener("click", dismissPicker);
  picker.addEventListener("close", () => { if (!picker.open) restoreIndex(); });
  picker.addEventListener("click", event => {
    if (event.target !== picker) return;
    const rect = picker.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dismissPicker();
  });

  const timers = new WeakMap();
  function clearCopied(button) {
    clearTimeout(timers.get(button));
    button.removeAttribute("data-copied");
    const label = button.querySelector(".button-text");
    if (label) label.textContent = "Copy prompt";
  }
  async function copyPrompt(style, button) {
    const text = style.prompt;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.className = "copy-buffer";
      field.value = text;
      (picker.open ? picker : document.body).append(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch {}
      field.remove();
      button.focus({ preventScroll: true });
      if (!copied) {
        const manual = by("manual-copy");
        by("manual-text").value = text;
        manual.showModal();
        by("manual-text").focus();
        by("manual-text").select();
        return;
      }
    }
    if (button.id === "copy-prompt" && active !== style) return;
    clearCopied(button);
    button.dataset.copied = "true";
    const label = button.querySelector(".button-text");
    if (label) label.textContent = "Copied";
    by("status").textContent = style.name + " prompt copied.";
    timers.set(button, setTimeout(() => clearCopied(button), 1800));
  }
  by("copy-prompt").addEventListener("click", () => copyPrompt(active, by("copy-prompt")));
  window.addEventListener("popstate", () => render());
  render();
})();

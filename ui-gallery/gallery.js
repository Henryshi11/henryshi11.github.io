(() => {
  const families = { future: "Future Forms", native: "Everyday", editorial: "Editorial", systems: "Technical", expressive: "Expressive" };
  const catalogue = [
    ["gilded", "Gilded Arcana", "future"], ["lightfield", "Lightfield", "future"],
    ["interval", "Interval", "future"], ["strata", "Strata", "future"],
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
  let active, unmount, overviewFilter = "all";

  function pageURL(id, family = "all") {
    const url = new URL("./", location.href);
    if (id) url.searchParams.set("style", id);
    else if (family !== "all") url.searchParams.set("family", family);
    return url;
  }

  const query=document.createElement("input");
  query.type="search"; query.className="style-query"; query.placeholder="Search styles or examples"; query.setAttribute("aria-label",query.placeholder);
  const savedKey="hs.ui.saved.1";let saved=new Set();
  try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||"[]").filter(id=>byId.has(id)))}catch{}
  filters.before(query);
  query.addEventListener("input",()=>setFilter(list.dataset.filter||"all"));
  const noResults=document.createElement("p");noResults.className="gallery-note";noResults.hidden=true;list.after(noResults);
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
    const pin=document.createElement("button");pin.type="button";pin.className="style-save";
    function label(){const on=saved.has(style.id);pin.setAttribute("aria-pressed",String(on));pin.title=(on?"Remove from saved":"Save style");pin.setAttribute("aria-label",pin.title+" · "+style.name);pin.textContent=on?"★":"☆"}
    label();pin.addEventListener("click",()=>{
      if(saved.has(style.id))saved.delete(style.id);else saved.add(style.id);
      try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
      label();setFilter(list.dataset.filter||"all");
    });
    caption.append(link, subject, pin, copy);
    card.append(frame, caption);
    observer.observe(frame);
    return card;
  }
  function prepareIndex() {
    if (!list.childElementCount) list.append(...catalogue.map(makeCard));
  }

  function setFilter(value) {
    prepareIndex();
    list.dataset.filter = value;
    for (const b of filters.children) b.setAttribute("aria-pressed", String(b.dataset.filter === value));
    let count=0;
    const terms=query.value.trim().toLowerCase().split(/\s+/);
    for(const card of list.children){
      const style=byId.get(card.querySelector(".style-tile").dataset.style);
      const include=value==="all"||value===style.family||(value==="saved"&&saved.has(style.id));
      const words=[style.name,style.title,style.family,families[style.family],style.prompt].join(" ").toLowerCase();
      card.hidden=!include||!terms.every(t=>words.includes(t));if(!card.hidden)count++;
    }
    noResults.hidden=!!count;noResults.textContent=value==="saved"&&!saved.size?"Select a star to save a style on this device.":"No results. Try another category or search term.";
    index.querySelector(".index-count").textContent=count+(count===1?" interface":" interfaces");
  }
  for (const [id, name] of Object.entries({ all: "All styles", ...families, saved:"Saved" })) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.filter = id;
    button.textContent = name;
    button.addEventListener("click", () => {
      setFilter(id);
      if (!picker.open) {
        overviewFilter = id;
        history.replaceState(null, "", pageURL(null, id));
      }
    });
    filters.append(button);
  }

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
    const params = new URL(location.href).searchParams;
    const style = byId.get(params.get("style"));
    if (unmount) unmount();
    unmount = null;
    active = style;
    index.hidden = Boolean(style);
    detail.hidden = !style;
    by("stage").replaceChildren();
    const root = document.documentElement;
    if (!style) {
      const requested = params.get("family");
      overviewFilter = requested==="saved" || Object.hasOwn(families, requested) ? requested : "all";
      setFilter(overviewFilter);
      delete root.dataset.skin;
      delete root.dataset.family;
      document.title = "UI Gallery · Henry Shi";
    } else {
      detail.querySelector(".back-gallery").href = pageURL(null, overviewFilter).href;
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
    const url = pageURL(id, overviewFilter);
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
    query.value="";setFilter("all");
    const selected = list.querySelector('[data-style="' + active.id + '"]');
    if (selected) selected.setAttribute("aria-current", "true");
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

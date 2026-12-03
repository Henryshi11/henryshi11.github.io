(() => {
  "use strict";
  const entries = [...document.querySelectorAll(".entry")];
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const available = new Set(filters.map(button => button.dataset.filter));
  function read() {
    const url = new URL(location.href);
    const tag = url.searchParams.get("tag");
    return { language: url.searchParams.get("lang") === "zh" ? "zh" : "en", tag: available.has(tag) ? tag : "all" };
  }
  function render() {
    const {language, tag} = read();
    document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
    document.title = language === "zh" ? "博客 · Henry Shi" : "Blog · Henry Shi";
    document.querySelectorAll("[data-en], [data-zh]").forEach(node => {
      node.hidden = !node.hasAttribute("data-" + language);
    });
    languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === tag)));
    entries.forEach(entry => { entry.hidden = tag !== "all" && !entry.dataset.tags.split(/\s+/).includes(tag); });
    document.querySelector("[data-empty]").hidden = entries.some(entry => !entry.hidden);
  }
  function update(change) {
    const values = {...read(), ...change};
    const url = new URL(location.href);
    if (values.language === "zh") url.searchParams.set("lang", "zh"); else url.searchParams.delete("lang");
    if (values.tag !== "all") url.searchParams.set("tag", values.tag); else url.searchParams.delete("tag");
    if (url.href !== location.href) history.pushState(null, "", url);
    render();
  }
  languageButtons.forEach(button => button.addEventListener("click", () => update({language: button.dataset.language})));
  filters.forEach(button => button.addEventListener("click", () => update({tag: button.dataset.filter})));
  addEventListener("popstate", render);
  document.querySelectorAll("[data-controls]").forEach(node => { node.hidden = false; });
  render();
})();

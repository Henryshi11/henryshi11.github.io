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

document.querySelectorAll("[data-copy-prompt]").forEach(button => {
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copyPrompt);
    const status = document.querySelector("[data-bear-copy-status]");
    const zh = document.documentElement.lang === "zh-Hans";
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = zh ? "已复制。" : "Copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = zh ? "已选中提示词，请手动复制。" : "Prompt selected. Copy it manually.";
    }
  });
});

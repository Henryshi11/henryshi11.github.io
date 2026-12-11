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

(() => {
  const items=[...document.querySelectorAll(".entry figure a img")];if(!items.length)return;
  const viewer=document.createElement("dialog");viewer.className="plates";viewer.setAttribute("aria-label","Illustrations");
  viewer.innerHTML='<img alt=""><footer><button aria-label="Previous">←</button><span aria-live="polite"></span><button aria-label="Next">→</button><button aria-label="Close">×</button></footer>';
  document.body.append(viewer);const img=viewer.querySelector("img"),buttons=viewer.querySelectorAll("button");let selected=0;
  function show(n){selected=(n+items.length)%items.length;img.src=items[selected].src;img.alt=items[selected].alt;viewer.querySelector("span").textContent=(selected+1)+" / "+items.length}
  items.forEach((item,i)=>item.closest("a").addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();show(i);viewer.showModal()}));
  buttons[0].onclick=()=>show(selected-1);buttons[1].onclick=()=>show(selected+1);buttons[2].onclick=()=>viewer.close();
  viewer.onkeydown=e=>{if(e.key==="ArrowRight")show(selected+1);if(e.key==="ArrowLeft")show(selected-1)};
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
  let x=null;img.onpointerdown=e=>{x=e.clientX};img.onpointercancel=()=>x=null;img.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>45)show(selected+(x>e.clientX?1:-1));x=null};
})();

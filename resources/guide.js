(() => {
  "use strict";
  function revealAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("a[data-moved-to]")) {
      location.replace(target.href);
      return;
    }
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView();
    }
  }
  const search = document.getElementById("benefit-search");
  if (search) {
    const finder = search.closest(".finder");
    const groups = Array.from(document.querySelectorAll("#benefits .group"));
    const normalize = value => value.toLowerCase().replace(/[–—-]/g, " ");
    const entries = groups.map(group => ({
      group,
      items: Array.from(group.querySelectorAll("details"), item => ({
        item,
        text: normalize(group.querySelector("h2").textContent + " " + item.textContent)
      }))
    }));
    function filter() {
      const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const {group, items} of entries) {
        let visible = 0;
        for (const {item, text} of items) {
          item.hidden = !words.every(word => text.includes(word));
          if (!item.hidden) visible++;
        }
        group.hidden = !visible;
        count += visible;
      }
      finder.querySelector("output").textContent = !words.length ? "" : count ? count + (count === 1 ? " match" : " matches") : "No matches. Try a school, program or product.";
    }
    function reset() {
      search.value = "";
      filter();
    }
    search.addEventListener("input", filter);
    document.querySelector(".jumps").addEventListener("click", event => {
      if (event.target.closest("a")) reset();
    });
    window.addEventListener("hashchange", reset);
    finder.hidden = false;
    filter();
  }
  revealAnchor();
  window.addEventListener("hashchange", revealAnchor);
  const toolFilter = document.querySelector(".tool-filter");
  if (toolFilter) {
    const choices = [...toolFilter.querySelectorAll("button[data-platform]")];
    const tools = [...document.querySelectorAll("#tool-list article[data-platform]")];
    const output = toolFilter.querySelector("output");
    function showTools(platform) {
      let count = 0;
      for (const tool of tools) {
        tool.hidden = platform !== "all" && tool.dataset.platform !== platform;
        if (!tool.hidden) count++;
      }
      for (const choice of choices) {
        choice.setAttribute("aria-pressed", String(choice.dataset.platform === platform));
      }
      output.textContent = count + (count === 1 ? " tool" : " tools");
    }
    for (const choice of choices) {
      choice.addEventListener("click", () => showTools(choice.dataset.platform));
    }
    window.addEventListener("hashchange", () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.hidden && tools.includes(target)) {
        showTools("all");
        target.scrollIntoView();
      }
    });
    showTools("all");
    toolFilter.hidden = false;
  }
  document.querySelectorAll("button[data-template]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const field = document.getElementById(button.dataset.template);
      const status = button.parentElement.querySelector("[role=status]");
      try {
        await navigator.clipboard.writeText(field.textContent);
        status.textContent = "Copied.";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(field);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Text selected. Use your device’s copy command.";
      }
    });
  });
})();

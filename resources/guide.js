(() => {
  "use strict";
  function revealAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView();
    }
  }
  revealAnchor();
  window.addEventListener("hashchange", revealAnchor);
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

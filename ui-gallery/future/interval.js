(() => {
  const specimens = window.uiSpecimens ||= {};
  // All outlines share a 136-unit cap height. Their advances determine the live spacing proof.
  const glyphs = {
    A: { advance: 126, path: "M0 136 48 0H69L126 136H95L81 101H27L15 136ZM32 87H75L52 30Z" },
    V: { advance: 129, path: "M0 0H32L77 104 114 0H129L79 136H59Z" },
    O: { advance: 126, path: "M63-2C101-2 126 26 126 68S101 138 63 138 0 110 0 68 25-2 63-2ZM71 127C94 127 105 103 101 66 97 28 81 6 56 9 34 12 23 36 26 70 29 105 46 131 71 127Z" },
    o: { advance: 94, path: "M47 40C75 40 94 60 94 89S75 138 47 138 0 118 0 89 19 40 47 40ZM51 129C66 128 74 112 72 88 70 61 59 46 43 48 27 50 20 67 22 90 24 115 35 131 51 129Z" },
    f: { advance: 81, path: "M4 136V130L17 127V57H1V46H17V35C17 12 32-2 56-2 69-2 77 2 81 5L74 20C66 13 60 9 53 9 43 9 39 18 39 33V46H68V57H39V127L57 130V136Z" },
    i: { advance: 46, path: "M4 136V130L15 126V59L3 55V50L36 42V126L46 130V136ZM11 14C11 6 16 1 24 1S37 6 37 14 32 27 24 27 11 22 11 14Z" }
  };
  const pairs = { AV: -19, Oo: 6, fi: -4 };
  const first = "AV";
  const svgStart = '<svg class="it-proof" viewBox="0 0 420 205" role="img" aria-label="Letterform sample, AV" preserveAspectRatio="xMidYMid meet">';
  function placement(pair, tracking) {
    const left = glyphs[pair[0]].advance;
    const separation = pairs[pair] + tracking;
    const width = left + separation + glyphs[pair[1]].advance;
    const start = (420 - width * 1.12) / 2;
    return { first: start, second: start + (left + separation) * 1.12 };
  }
  function glyphTransform(x) { return "translate(" + x.toFixed(2) + " 25) scale(1.12)"; }
  function proof(pair) {
    const p = placement(pair, 0);
    return svgStart + `
      <g class="it-lines" fill="none" vector-effect="non-scaling-stroke">
        <path d="M17 25H403M17 177.32H403"/><path class="it-cross" d="M17 21v8m386-8v8M17 173.32v8m386-8v8"/>
      </g>
      <g fill="currentColor" fill-rule="evenodd">
        <g data-it-slot="0" transform="${glyphTransform(p.first)}"><path d="${glyphs[pair[0]].path}"/></g>
        <g data-it-slot="1" transform="${glyphTransform(p.second)}"><path d="${glyphs[pair[1]].path}"/></g>
      </g>
      <g class="it-reg" aria-hidden="true"><path d="M13 6h11v3H13z"/><path d="M396 193h11v3h-11z"/></g>
    </svg>`;
  }
  specimens.interval = {
    title: "Letterform proof",
    prompt: "Build a minimalist letterform proof for [product]. Give a pair of original, oversized graphite glyphs most of a warm-white canvas. Draw hairline cap-height and baseline guides, with two small vermilion registration marks. Center the pair by its combined advance as spacing changes. Set the specimen selector and a keyboard-operable tracking slider on one ruled strip, stacking them on narrow screens. Keep the controls compact and let the counters and negative space carry the composition.",
    html: `<div class="it-sheet">
      <div class="it-paper">${proof(first)}</div>
      <div class="it-console">
        <div class="it-pairs" role="group" aria-label="Letter pair">
          ${Object.keys(pairs).map(pair => `<button type="button" data-it-pair="${pair}" aria-pressed="${pair === first}">${pair}</button>`).join("")}
        </div>
        <label class="it-track"><span>Tracking</span><input type="range" min="-12" max="42" step="1" value="0" aria-label="Tracking, in hundredths of an em" aria-valuetext="0 em"><output>0.00 em</output></label>
      </div></div>`,
    mount(host) {
      const proof = host.querySelector(".it-proof");
      const slots = Array.from(proof.querySelectorAll("[data-it-slot]"));
      const buttons = Array.from(host.querySelectorAll("[data-it-pair]"));
      const slider = host.querySelector("input");
      const output = host.querySelector("output");
      let pair = first;
      function draw() {
        const tracking = Number(slider.value);
        const value = (tracking / 100).toFixed(2) + " em";
        const p = placement(pair, tracking * 1.36);
        slots[0].setAttribute("transform", glyphTransform(p.first));
        slots[1].setAttribute("transform", glyphTransform(p.second));
        slots.forEach((slot, i) => slot.firstElementChild.setAttribute("d", glyphs[pair[i]].path));
        output.value = value;
        slider.setAttribute("aria-valuetext", value);
        proof.setAttribute("aria-label", "Letterform sample, " + pair + ", tracking " + value);
      }
      buttons.forEach(button => button.addEventListener("click", () => {
        if (pair === button.dataset.itPair) return;
        pair = button.dataset.itPair;
        buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        draw();
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          slots.forEach((slot, i) => slot.firstElementChild.animate([
            { transform: "translateX(" + (i === 0 ? -4 : 4) + "px)", opacity: .72 },
            { transform: "translateX(0)", opacity: 1 }
          ], { duration: 175, easing: "ease-out" }));
        }
      }));
      slider.addEventListener("input", draw);
    }
  };
})();

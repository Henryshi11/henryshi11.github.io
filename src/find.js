(() => {
  "use strict";

  const mount = document.querySelector("[data-quick-find]");
  if (!mount) return;

  const entries = [];
  const add = (title, href, kind, keywords = "") => entries.push({title, href, kind, keywords});
  add("All work", "#projects", "Collection", "portfolio projects");
  add("Games", "#games", "Collection", "play puzzle arcade");
  add("Interactive worlds", "#worlds", "Collection", "explore simulation");
  add("Daily news", "./news/", "Briefing", "headlines today daily brief morning evening latest stories");
  add("Resources", "./resources/", "Directory");
  add("Practical tools", "./resources/tools/", "Directory", "utilities");
  add("UI Gallery", "/ui-gallery/", "Collection", "interactive examples copy design prompt layout desktop settings terminal dashboard newspaper editorial");
  add("Prompt library", "./resources/prompts/", "Directory", "templates instructions");
  add("Benefits", "./resources/benefits/", "Directory", "perks credits subscriptions");
  add("Canadian student benefits", "./resources/students/", "Directory", "students school university college education discounts grants");
  add("About Henry", "#about", "Page", "background biography Calgary");
  add("Get in touch", "#services", "Contact", "hire inquiries contact custom website contact Henry");

  add("Blog", "./blog/", "Journal", "writing stories notes 博客");
  add("Little White Bear", "./blog/#little-white-bear", "Art", "prompts illustration art styles 小白熊 画风");
  add("Freedom Is the Ability to Say No", "./blog/education-and-freedom/", "Essay", "education 教育 自由");
  add("The Paradox of Technological Containment", "./blog/technological-containment/", "Essay", "technology supply chains 科技 通信");
  add("The paperwork I’d save before the year ends", "./blog/#year-end-paperwork", "Blog", "receipts Canada taxes documents");
  add("AI Did Something Dumb Again", "./blog/#ai-did-something-dumb", "Blog", "reflections");
  const projectAliases = {
    "calgary-city": "Calgary Alberta YYC driving game simulator downtown Bow River Centre Street Deerfoot 卡尔加里 卡尔加里市中心 驾驶 开车 城市模拟",
    "milkfrog-ai":"奶蛙 奶蛙AI frog chat memes",
    "qingming-scroll": "清明上河图 汴河入画 张择端 汴京 虹桥 Qingming Scroll Festival Bianjing Rainbow Bridge Song dynasty handscroll",
    aurelride: "骑行 自行车 bike biking cycling bicycle fantasy Aurel Ride",
    "photon-maze": "光学 迷宫 light laser optics optical mirror glass puzzle",
    livingpond: "荷塘 锦鲤 living pond koi fish lily lotus ripples wallpaper desktop",
    snowboard: "滑雪 雪境 单板 双板 雪崩 Aurel Peak Boreal ski skiing snowboarding snowboard alpine mountain avalanche",
    teris: "塔防 方块 塔防游戏 tower defence block balance iOS iPhone"
  };
  for (const project of window.portfolioCatalog?.projects || []) {
    add(project.title, "#project/" + project.id, "Project", projectAliases[project.id]);
  }

  const addGroup = (base, kind, rows) => {
    for (const [id, title, keywords] of rows) add(title, base + "#" + id, kind, keywords);
  };
  addGroup("./resources/tools/", "Tool", [
    ["buzz", "Buzz · Offline subtitles", "buzz classic audio video transcription transcribe captions subtitle srt whisper"],
    ["squoosh", "Squoosh · Compress images", "image compression resize shrink picture photo webp jpeg png browser"],
    ["losslesscut", "LosslessCut · Trim video", "cut clip split lossless video editing without reencoding"],
    ["openrefine", "OpenRefine · Clean spreadsheet data", "csv excel data cleanup cleaning duplicate names columns spreadsheet"]
  ]);
  addGroup("./resources/prompts/", "Prompt", [
    ["plain-english", "Say it in plain English", "aviation aircraft maintenance flight rules simple words writing instructions"],
    ["end-state", "Start with the finished version", "goal ambitious universal product end state prototype"],
    ["poster-spec", "Turn a poster into a style sheet", "design reference brand poster layout graphic design"],
    ["less-copy", "Make the layout do the explaining", "design UI interface UX copy labels text"],
    ["performance", "Chase a 100x speedup", "benchmark optimization performance faster"],
    ["less-code", "Cut the code, keep the contract", "refactor simplify reduce code"],
    ["property-tests", "Make a fixed bug police its whole family", "property based tests regression testing"],
    ["invariants", "Prove the rule or break it", "algorithm invariants proof counterexamples"]
  ]);
  addGroup("./resources/benefits/", "Benefit", [
    ["google-flow", "Google Flow video credits", "Google AI Pro video filmmaking"],
    ["google-colab", "Colab GPU time", "Google AI Pro compute units notebook"],
    ["google-cloud", "Google Cloud credit", "Google AI Pro developer billing"],
    ["flow-music", "Flow Music", "Google AI Pro credits audio"],
    ["openai-api", "OpenAI API credit", "ChatGPT Pro developer credits"],
    ["calgary-learning", "LinkedIn Learning for Library", "Calgary public library courses"]
  ]);
  addGroup("./resources/students/", "Student benefit", [
    ["amazon-prime", "Amazon Prime for Young Adults", "student shipping discount membership"],
    ["figma", "Figma for Education", "student design prototyping"],
    ["github-pack", "GitHub Student Developer Pack", "student coding education"],
    ["azure-students", "Azure for Students", "Microsoft cloud credit"],
    ["calgary-upass", "Calgary Transit UPass", "campus bus train transit pass"]
  ]);

  const clean = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const singular = word => word.replace(/ies$/, "y").replace(/([^s])s$/, "$1");
  const ignored = new Set(["a", "an", "and", "for", "in", "of", "the", "to", "my"]);
  for (const e of entries) {
    e.label = clean(e.title);
    e.words = clean([e.title, e.kind, e.keywords].join(" ")).split(" ").map(singular);
  }

  mount.innerHTML = '<form class="site-find" role="search" aria-label="Find on this site">' +
    '<label for="quick-find-query" class="sr">Find a project or resource</label>' +
    '<div class="site-find-field"><input type="search" id="quick-find-query" placeholder="Find a project or resource" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-controls="quick-find-results"></div>' +
    '<div class="site-find-panel" hidden><ul id="quick-find-results" aria-label="Search results"></ul><div class="site-find-empty" hidden>No matches</div></div>' +
    '<span class="sr" role="status"></span></form>';
  const form = mount.querySelector("form");
  const input = form.querySelector("input");
  const panel = form.querySelector(".site-find-panel");
  const list = form.querySelector("ul");
  const empty = form.querySelector(".site-find-empty");
  const status = form.querySelector("[role=status]");
  function close() {
    panel.hidden = true;
    list.replaceChildren();
    status.textContent = "";
  }
  function reset() {
    input.value = "";
    close();
  }
  function render() {
    const query = clean(input.value);
    if (!query) return close();
    const terms = query.split(" ").filter(word => !ignored.has(word)).map(singular);
    const hits = terms.length ? entries.filter(e => terms.every(t => e.words.some(w => w.startsWith(t)))) : [];
    const rank = e => (e.label === query ? 8 : e.label.startsWith(query) ? 4 : 0) +
      terms.filter(t => e.words.includes(t)).length;
    hits.sort((a, b) => rank(b) - rank(a));
    const shown = hits.slice(0, 6);
    const fragment = document.createDocumentFragment();
    for (const entry of shown) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      const kind = document.createElement("small");
      link.href = entry.href;
      link.textContent = entry.title;
      kind.textContent = entry.kind;
      link.append(kind);
      li.append(link);
      fragment.append(li);
    }
    list.replaceChildren(fragment);
    empty.hidden = shown.length > 0;
    panel.hidden = false;
    status.textContent = shown.length ? shown.length + (shown.length === 1 ? " result shown" : " results shown") : "No matches";
  }

  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!panel.hidden) list.querySelector("a")?.click();
  });
  form.addEventListener("keydown", event => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      reset();
      input.focus();
    } else if (!panel.hidden && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      const links = [...list.querySelectorAll("a")];
      if (!links.length) return;
      event.preventDefault();
      const index = links.indexOf(event.target);
      if (event.key === "ArrowUp" && index === 0) input.focus();
      else if (event.key === "ArrowUp") links[index > 0 ? index - 1 : links.length - 1].focus();
      else links[Math.min(index + 1, links.length - 1)].focus();
    }
  });
  form.addEventListener("focusout", event => {
    if (!form.contains(event.relatedTarget)) close();
  });
  document.addEventListener("pointerdown", event => {
    if (!form.contains(event.target)) close();
  });
  window.addEventListener("hashchange", reset);
  window.addEventListener("pageshow", event => { if (event.persisted) reset(); });
})();

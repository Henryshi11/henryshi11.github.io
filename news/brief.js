(() => {
  "use strict";

  const mounts = [...document.querySelectorAll("[data-news-brief]")];
  if (!mounts.length) return;
  const params = new URL(location.href).searchParams;
  let preference;
  try { preference = localStorage.getItem("northworks-news-lang"); } catch {}
  const lang = ["en", "zh"].includes(params.get("lang")) ? params.get("lang") : preference === "zh" ? "zh" : "en";
  try { localStorage.setItem("northworks-news-lang", lang); } catch {}
  const zh = lang === "zh";
  const locale = zh ? "zh-CN" : "en-CA";
  const tr = (en, cn) => zh ? cn : en;
  if (mounts.some(node => node.dataset.newsBrief === "full")) {
    document.documentElement.lang = locale;
    document.title = tr("Daily brief · Henry Shi", "每日新闻 · Henry Shi");
  }
  const textFields = ["topic", "headline", "summary", "impact", "detail"];
  const completeZh = story => story.zh && textFields.every(field => hasText(story.zh[field]));
  const directory = new URL("./", document.currentScript.src);
  // Alberta stopped seasonal clock changes in November 2026. Older user devices
  // can still have the former winter rule for America/Edmonton.
  const permanentTime = Date.parse("2026-11-01T06:00:00Z");
  function formatters(timeZone, showZone) {
    return {
      day: new Intl.DateTimeFormat(locale, {timeZone, year: "numeric", month: "2-digit", day: "2-digit"}),
      date: new Intl.DateTimeFormat(locale, {timeZone, year: "numeric", month: "short", day: "numeric"}),
      clock: new Intl.DateTimeFormat(locale, {timeZone, hour: "numeric", minute: "2-digit", ...(showZone && {timeZoneName: "short"})})
    };
  }
  const historical = formatters("America/Edmonton", true);
  const alberta = formatters("Etc/GMT+6", false);
  const zoneFor = instant => instant.getTime() >= permanentTime ? alberta : historical;
  function dayKey(instant) { return zoneFor(instant).day.format(instant); }
  const hasText = value => typeof value === "string" && value.trim().length > 0;
  const isTimestamp = value => hasText(value)
    && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)
    && Number.isFinite(Date.parse(value));
  function calendarDate(value) {
    if (!hasText(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const instant = new Date(value + "T12:00:00Z");
    return Number.isFinite(instant.getTime()) && instant.toISOString().slice(0, 10) === value ? instant : null;
  }

  function safeSource(source) {
    if (!source || !hasText(source.name) || !hasText(source.url)) return false;
    try {
      const url = new URL(source.url);
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
    } catch { return false; }
  }

  function usableStory(story) {
    return story && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(story.id || "")
      && [story.headline, story.summary, story.impact].every(hasText)
      && isTimestamp(story.updatedAt) && Array.isArray(story.sources) && story.sources.some(safeSource);
  }

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function timeLabel(value, editionDay) {
    const civilDate = calendarDate(value);
    if (civilDate) {
      const node = element("time", "", zoneFor(civilDate).date.format(civilDate));
      node.dateTime = value;
      return node;
    }
    const instant = new Date(value);
    const zone = zoneFor(instant);
    const time = zone.clock.format(instant) + (zone === alberta ? " ABT" : "");
    const full = zone.date.format(instant) + " · " + time;
    const node = element("time", "", dayKey(instant) === editionDay ? time : full);
    node.dateTime = value;
    node.title = full + tr(" · Calgary time", " · 卡尔加里时间");
    return node;
  }

  function header(full, edition, index) {
    const head = element("header", "nb-header");
    const title = element(full ? "h1" : "h2", "nb-title", tr("Daily brief", "每日新闻"));
    title.id = "nb-title-" + index;
    head.append(title);
    if (edition) {
      const stamp = element("p", "nb-edition");
      const period = edition.edition === "morning" ? tr("Morning", "早报") : tr("Evening", "晚报");
      const stale = dayKey(new Date(edition.updatedAt)) !== dayKey(new Date());
      stamp.append(element("span", "nb-period", zh ? (stale ? "最新" : "") + period : stale ? "Latest " + period.toLowerCase() + " edition" : period + " edition"),
        timeLabel(edition.updatedAt));
      head.append(stamp);
    }
    const controls = element("div", "nb-controls");
    const toggle = element("nav", "nb-language");
    toggle.setAttribute("aria-label", tr("News language", "新闻语言"));
    for (const [code, label] of [["en", "English"], ["zh", "简体中文"]]) {
      const choice = element("a", "nb-language-option", label);
      choice.lang = code === "zh" ? "zh-CN" : "en";
      const url = new URL(location.href);
      url.searchParams.set("lang", code);
      if (!full) url.hash = "";
      choice.href = url.href;
      if (lang === code) choice.setAttribute("aria-current", "true");
      toggle.append(choice);
    }
    controls.append(toggle);
    if (!full) {
      const link = element("a", "nb-all", tr("Full brief", "完整新闻"));
      const url = new URL(directory.href);
      url.searchParams.set("lang", lang);
      link.href = url.href;
      controls.append(link);
    }
    head.append(controls);
    return head;
  }

  function setOpen(button, panel, open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.closest(".nb-card").classList.toggle("nb-open", open);
  }

  function openFromHash() {
    const section = mounts.find(node => node.dataset.newsBrief === "full");
    if (!section) return;
    section.querySelector(".nb-rotated")?.remove();
    const id = location.hash.slice(1);
    if (!id.startsWith("story-")) return;
    const card = document.getElementById(id);
    const button = card?.querySelector("button.nb-trigger");
    if (!button) {
      const grid = section.querySelector(".nb-grid");
      if (grid) grid.before(element("p", "nb-rotated", tr("That story is no longer in the current edition.", "该新闻已不在当前版本中。")));
      return;
    }
    setOpen(button, card.querySelector(".nb-detail"), true);
    card.scrollIntoView({block: "start"});
  }

  function storyCard(story, full, editionDay) {
    const id = "story-" + story.id;
    const copy = zh && completeZh(story) ? story.zh : story;
    const article = element("article", "nb-card");
    if (full) article.id = id;
    const meta = element("div", "nb-meta");
    if (hasText(copy.topic)) meta.append(element("span", "nb-topic", copy.topic));
    const sources = story.sources.filter(safeSource);
    const reporting = sources.find(source => isTimestamp(source.publishedAt))
      || sources.find(source => calendarDate(source.publishedAt));
    const stamp = element("span", "nb-asof");
    if (reporting) stamp.append(tr("Reported ", "报道于 "), timeLabel(reporting.publishedAt, editionDay));
    else if (calendarDate(story.eventDate)) stamp.append(tr("Event ", "事件日期 "), timeLabel(story.eventDate));
    else stamp.append(tr("Reviewed ", "核实于 "), timeLabel(story.updatedAt, editionDay));
    meta.append(stamp);
    const heading = element(full ? "h2" : "h3", "nb-headline");
    const trigger = element(full ? "button" : "a", "nb-trigger", copy.headline);
    const mark = element("span", "nb-mark");
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = full ? "+" : "↗";
    trigger.append(mark);
    heading.append(trigger);
    const impact = element("p", "nb-impact");
    impact.append(element("strong", "", tr("Impact", "影响")), " " + copy.impact);
    article.append(meta, heading, element("p", "nb-summary", copy.summary), impact);
    if (!full) {
      const url = new URL("#" + id, directory);
      url.searchParams.set("lang", lang);
      trigger.href = url.href;
      return article;
    }

    const panel = element("div", "nb-detail");
    panel.id = id + "-detail";
    panel.hidden = true;
    if (hasText(copy.detail)) panel.append(element("p", "", copy.detail));
    const reviewed = element("p", "nb-reviewed", tr("Reviewed ", "核实于 "));
    reviewed.append(timeLabel(story.updatedAt));
    panel.append(reviewed);
    const references = element("ul", "nb-sources");
    references.setAttribute("aria-label", tr("Sources", "新闻来源"));
    for (const source of sources) {
      const li = element("li", "");
      const link = element("a", "", source.name);
      link.href = source.url;
      li.append(link);
      if (isTimestamp(source.publishedAt) || calendarDate(source.publishedAt)) li.append(tr(" · Reported ", " · 报道于 "), timeLabel(source.publishedAt));
      references.append(li);
    }
    panel.append(element("p", "nb-source-heading", tr(references.children.length === 1 ? "Source" : "Sources", "新闻来源")), references);
    article.append(panel);
    trigger.type = "button";
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", panel.id);
    trigger.addEventListener("click", () => {
      const open = panel.hidden;
      setOpen(trigger, panel, open);
      if (open) history.replaceState(history.state, "", "#" + id);
      else if (location.hash === "#" + id) history.replaceState(history.state, "", location.pathname + location.search);
    });
    return article;
  }

  function render(data) {
    const edition = data && ["morning", "evening"].includes(data.edition)
      && isTimestamp(data.updatedAt) && Array.isArray(data.stories) ? data : null;
    const ids = new Set();
    const stories = (edition?.stories || []).filter(story => {
      if (!usableStory(story) || ids.has(story.id)) return false;
      ids.add(story.id);
      return true;
    }).slice(0, 4);
    for (const [index, section] of mounts.entries()) {
      const full = section.dataset.newsBrief === "full";
      if (!full && !section.id) section.id = "daily-brief";
      section.lang = locale;
      section.setAttribute("aria-labelledby", "nb-title-" + index);
      section.replaceChildren(header(full, stories.length ? edition : null, index));
      if (!stories.length) {
        section.append(element("p", "nb-empty", tr("No verified edition is available yet.", "暂无已核实的新闻版本。")));
        continue;
      }
      if (zh && stories.some(story => !completeZh(story))) section.append(element("p", "nb-translation-note", "部分新闻暂缺中文译文，以下保留英文原文。"));
      const grid = element("div", "nb-grid");
      const editionDay = dayKey(new Date(edition.updatedAt));
      for (const story of stories) grid.append(storyCard(story, full, editionDay));
      section.append(grid);
      if(full){
        const btn=element("button","nb-all",tr("Show all sources", "展开全部来源"));btn.type="button";
        const buttons=()=>[...grid.querySelectorAll("button.nb-trigger")];
        const sync=()=>{const all=buttons().every(b=>b.getAttribute("aria-expanded")==="true");btn.textContent=all?tr("Hide all sources", "收起全部来源"):tr("Show all sources", "展开全部来源");btn.setAttribute("aria-expanded",String(all))};
        btn.addEventListener("click",()=>{const show=btn.getAttribute("aria-expanded")!=="true";for(const b of buttons())setOpen(b,document.getElementById(b.getAttribute("aria-controls")),show);if(!show&&location.hash.startsWith("#story-"))history.replaceState(history.state,"",location.pathname+location.search);sync()});
        section.querySelector(".nb-controls").append(btn);grid.addEventListener("click",sync);window.addEventListener("hashchange",sync);sync();
      }
    }
    if (mounts.some(node => node.dataset.newsBrief === "full")) openFromHash();
    else if (params.has("lang") && !location.hash) mounts[0].scrollIntoView({block: "start"});
  }

  window.addEventListener("hashchange", openFromHash);
  fetch(new URL("edition.json", directory), {cache: "no-cache"})
    .then(response => {
      if (!response.ok) throw Error("Edition unavailable");
      return response.json();
    })
    .then(render)
    .catch(() => render(null));
})();

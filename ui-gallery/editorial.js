(() => {
  const specimens = window.uiSpecimens || (window.uiSpecimens = {});

  const sessions = [
    { time: "10:00", title: "The shape of a letter", kind: "Talks", room: "Auditorium" },
    { time: "11:30", title: "Working with a grid", kind: "Workshops", room: "Studio A" },
    { time: "14:00", title: "Signs at street level", kind: "Talks", room: "Auditorium" },
    { time: "15:15", title: "Type in motion", kind: "Workshops", room: "Studio B" }
  ];

  function sessionRows(filter) {
    return sessions.filter(session => filter === "All" || session.kind === filter).map(session => `
      <li><time>${session.time}</time><strong>${session.title}</strong><span>${session.room}</span></li>`).join("");
  }

  specimens.swiss = {
    title: "Festival programme",
    prompt: "Design [product] as a Swiss festival programme. Build an asymmetric twelve-column grid with a two-line grotesque headline on the left and an oversized red date on the right. Set small utility text against strong black rules. Align time, title and venue on three clean columns. Give track filters a visible selected state and make them change the actual schedule. On narrow screens, tuck the venue below the title.",
    html: `<div class="ed-demo ed-swiss">
      <div class="ed-swiss-sheet"><div class="ed-swiss-kicker"><span>Design assembly</span><span>Zürich / Programme</span></div>
      <div class="ed-swiss-poster"><h2>Form &amp;<br>Function</h2><div class="ed-swiss-date"><b>24</b><span>October</span></div></div>
      <div class="ed-swiss-filters" role="group" aria-label="Programme track">
      ${["All","Talks","Workshops"].map((name, i) => `<button type="button" data-track="${name}" aria-pressed="${i === 0}">${name}</button>`).join("")}
      </div><ul class="ed-swiss-rows" aria-live="polite">${sessionRows("All")}</ul></div></div>`,
    mount(host) {
      const list = host.querySelector(".ed-swiss-rows");
      for (const button of host.querySelectorAll("[data-track]")) {
        button.onclick = () => {
          list.innerHTML = sessionRows(button.dataset.track);
          host.querySelectorAll("[data-track]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        };
      }
    }
  };

  const stories = [
    { section: "Arts", title: "A window seat for the afternoon", by: "Mara Lane", scene: "window", caption: "Study of a reading room", lead: "On the second floor, a rectangle of winter light crosses the tables. One reader keeps moving her chair to follow it.", body: "By three, the light has reached the atlas shelf. She closes her book around a bus ticket and gives up her place to a tall fern. It has been a good afternoon for both of them." },
    { section: "City", title: "A bridge in two directions", by: "Eli Ward", scene: "bridge", caption: "East span at low water", lead: "From the towpath, the bridge looks almost still. Climb the steps and the same length of iron becomes a busy little street.", body: "A baker carries a tray of rolls west. A child wheels a red bicycle east. They meet at the midpoint and slow, just long enough to let a gull land on the rail." },
    { section: "Field", title: "Where the dunes begin", by: "Iris Reed", scene: "dunes", caption: "Wind marks on the shore", lead: "Beyond the last fence, marram grass writes fine arcs in the sand. The wind starts the drawing again after every tide.", body: "A loose ribbon of seaweed catches on the fence. A few grains settle in its lee. By the time we turn back, a new ridge as tall as a thumbnail has formed." }
  ];

  function storyMarkup(story) {
    return `<div class="ed-news-copy"><small>${story.section} / Essay</small><h3>${story.title}</h3><p class="ed-news-by">By ${story.by}</p><p class="ed-news-lead">${story.lead}</p>
      <p class="ed-news-body" hidden>${story.body}</p><button type="button" class="ed-news-read" aria-expanded="false">Read essay <span aria-hidden="true">↗</span></button></div>
      <figure><div class="ed-news-engraving" data-scene="${story.scene}" aria-hidden="true"><i></i><b></b><em></em></div><figcaption>${story.caption}</figcaption></figure>`;
  }

  specimens.broadsheet = {
    title: "Weekend newspaper",
    prompt: "Lay out [product] as a weekend broadsheet. Center a heavy serif masthead above a double rule. Place the lead story and its byline in a text column beside a monochrome engraved illustration with a caption. Use thin column rules, a restrained oxblood accent and tight headline leading. Section buttons must replace the article and illustration together. Let readers expand the essay in place. Stack the columns on a phone.",
    html: `<div class="ed-demo ed-news"><div class="ed-news-page"><header><div class="ed-news-top"><span>Independent essays</span><span>Weekend edition</span></div>
      <h2>The Sunday Record</h2><nav aria-label="Newspaper sections">${stories.map((s,i)=>`<button type="button" data-section="${i}" aria-pressed="${i===0}">${s.section}</button>`).join("")}</nav></header>
      <article aria-live="polite">${storyMarkup(stories[0])}</article></div></div>`,
    mount(host) {
      const article = host.querySelector(".ed-news article");
      for (const button of host.querySelectorAll("[data-section]")) {
        button.onclick = () => {
          article.innerHTML = storyMarkup(stories[Number(button.dataset.section)]);
          host.querySelectorAll("[data-section]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        };
      }
      article.onclick = event => {
        const button = event.target.closest(".ed-news-read");
        if (!button) return;
        const paragraph = article.querySelector(".ed-news-body");
        paragraph.hidden = !paragraph.hidden;
        button.setAttribute("aria-expanded", String(!paragraph.hidden));
        button.textContent = paragraph.hidden ? "Read essay ↗" : "Close essay ↑";
      };
    }
  };

  const prints = [
    { key: "tide", name: "Fold in Blue", medium: "Cut paper and ink", year: "No. 01", description: "Two ultramarine folded planes intersect a terracotta disc on warm paper." },
    { key: "eclipse", name: "Eclipse Study", medium: "Two-colour screenprint", year: "No. 02", description: "An ink-black disc overlaps a saffron crescent above fine red parallel lines." },
    { key: "reeds", name: "Parallel Weather", medium: "Gouache on board", year: "No. 03", description: "Olive and terracotta stripes cross a pale sun on a field of deep green." }
  ];
  function art(key) {
    return `<span class="ed-art" data-print="${key}" aria-hidden="true"><i></i><b></b><em></em></span>`;
  }
  function exhibit(print) {
    return `<div class="ed-exhibit-wall"><div class="ed-exhibit-frame" role="img" aria-label="${print.description}">${art(print.key)}</div></div>
      <figcaption><div><small>${print.year}</small><h3>${print.name}</h3></div><span>${print.medium}</span></figcaption>`;
  }
  specimens.gallery = {
    title: "Print exhibition",
    prompt: "Present [product] as a small print exhibition. Reserve the largest area for one original geometric artwork on a plaster wall, recessed inside a matte and a thin dark frame. Beneath it, align a serif title and a quiet medium label. Use an illustrated contact strip for navigation. Selecting a small print must replace the large work and caption. Keep the whole piece visible at every width.",
    html: `<div class="ed-demo ed-exhibit"><div class="ed-exhibit-inner"><header><h2>Studies in Form</h2><span>Print room</span></header>
      <figure aria-live="polite">${exhibit(prints[0])}</figure><div class="ed-contact" role="group" aria-label="Choose a print">
      ${prints.map((p,i)=>`<button type="button" data-print-index="${i}" aria-label="${p.name}" aria-pressed="${i===0}">${art(p.key)}</button>`).join("")}</div></div></div>`,
    mount(host) {
      for (const button of host.querySelectorAll("[data-print-index]")) {
        button.onclick = () => {
          host.querySelector(".ed-exhibit figure").innerHTML = exhibit(prints[Number(button.dataset.printIndex)]);
          host.querySelectorAll("[data-print-index]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        };
      }
    }
  };

  const chapters = [
    { title: "The crossing", first: "The ferry left before the town had quite woken. On the quay, a single lamp still burned. Its reflection followed us longer than the houses did.", second: "Halfway across, the deckhand turned off the cabin radio. For a minute we could hear the river working beneath the boards." },
    { title: "The orchard", first: "Beyond the gate the trees stood in uneven rows. Someone had hung little tin bells from the lowest branches. They were silent until we passed.", second: "At the far wall, a green apple rested in the grass. I put it in my pocket and carried the smell of the orchard into the next town." },
    { title: "The return", first: "The key turned with its familiar hesitation. Inside, nothing seemed to have moved except the square of light that now reached the stairs.", second: "I set the apple on the table. In the quiet of the kitchen I thought I heard the small bells once more, though there was no wind." }
  ];
  function bookSpread(i) {
    const c = chapters[i];
    return `<section class="ed-book-page ed-book-left"><small>Chapter ${["I","II","III"][i]}</small><h3>${c.title}</h3><p>${c.first}</p><span class="ed-folio">${i*2+8}</span></section>
      <section class="ed-book-page ed-book-right"><small class="ed-running">The River Notebook</small><p>${c.second}</p><span class="ed-folio">${i*2+9}</span></section>`;
  }
  specimens.paperback = {
    title: "Chapter reader",
    prompt: "Design [product] as an open cloth-bound reader. Place two cream pages on a moss-green cover with a shaded central gutter, generous outer margins, running titles and folios. Begin each chapter with small caps, an italic serif heading and a drop initial. Use Previous and Next controls with endpoint states. On a phone show both passages in reading order on a single continuous page.",
    html: `<div class="ed-demo ed-book"><div class="ed-book-table"><header><h2>The River Notebook</h2><span>Short fiction</span></header>
      <div class="ed-book-spread" aria-live="polite">${bookSpread(0)}</div>
      <nav aria-label="Chapter navigation"><button type="button" data-turn="-1" disabled>← Previous</button><span class="ed-book-count">1 / 3</span><button type="button" data-turn="1">Next →</button></nav></div></div>`,
    mount(host) {
      let chapter = 0;
      const buttons = Array.from(host.querySelectorAll("[data-turn]"));
      buttons.forEach(button => {
        button.onclick = () => {
          chapter = Math.max(0, Math.min(chapters.length - 1, chapter + Number(button.dataset.turn)));
          host.querySelector(".ed-book-spread").innerHTML = bookSpread(chapter);
          host.querySelector(".ed-book-count").textContent = (chapter + 1) + " / " + chapters.length;
          buttons[0].disabled = chapter === 0;
          buttons[1].disabled = chapter === chapters.length - 1;
        };
      });
    }
  };

  const arrangements = [
    ["disc","stripe","wedge","arch","dot","half"],
    ["arch","half","dot","stripe","wedge","disc"],
    ["wedge","dot","arch","disc","half","stripe"],
    ["half","disc","stripe","dot","arch","wedge"]
  ];
  function tiles(order) {
    return arrangements[order].map(shape=>`<span class="ed-shape" data-shape="${shape}"><i></i></span>`).join("");
  }
  specimens.bauhaus = {
    title: "Composition builder",
    prompt: "Turn [product] into a Bauhaus composition instrument. Divide a cream sheet into an asymmetrical control column and a large six-cell canvas. Draw forms from circles, half-discs, wedges and stripes in vermilion, ultramarine, black and ochre. Use heavy grotesque type and flat square controls. Provide separate actions to rotate every motif, rearrange the six positions and reset the design. On a phone put the canvas above the controls.",
    html: `<div class="ed-demo ed-form"><div class="ed-form-sheet"><div class="ed-form-toolbar"><small>Form workshop</small><h2>Shape <br>press<span aria-hidden="true">.</span></h2>
      <div class="ed-form-tools"><button type="button" data-form="rotate">Rotate <span aria-hidden="true">↻</span></button><button type="button" data-form="arrange">Rearrange <span aria-hidden="true">⇄</span></button><button type="button" data-form="reset" disabled>Reset</button></div></div>
      <div class="ed-form-print"><div class="ed-form-canvas" role="img" aria-label="Six geometric motifs in the first arrangement">${tiles(0)}</div><output>Composition 01 · 0°</output></div></div></div>`,
    mount(host) {
      let order = 0, rotation = 0;
      const canvas = host.querySelector(".ed-form-canvas");
      const reset = host.querySelector('[data-form="reset"]');
      host.querySelector(".ed-form-tools").onclick = event => {
        const button = event.target.closest("[data-form]");
        if (!button) return;
        if (button.dataset.form === "rotate") rotation = (rotation + 90) % 360;
        if (button.dataset.form === "arrange") order = (order + 1) % arrangements.length;
        if (button.dataset.form === "reset") { order = 0; rotation = 0; }
        canvas.innerHTML = tiles(order);
        canvas.style.setProperty("--ed-angle", rotation + "deg");
        const label = "Composition 0" + (order + 1) + " · " + rotation + "°";
        host.querySelector("output").textContent = label;
        canvas.setAttribute("aria-label", label);
        reset.disabled = !order && !rotation;
      };
    }
  };
})();

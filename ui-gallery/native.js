(() => {
  const specimens = window.uiSpecimens ||= {};
  const sections = ["Appearance", "Notifications", "Sound"];
  const icons = ["◐", "◉", "♪"];
  function settingsNav() {
    return sections.map((name, i) => `<button type="button" data-section="${name}" aria-pressed="${i === 0}"><b aria-hidden="true">${icons[i]}</b>${name}</button>`).join("");
  }
  function appearance(state) {
    const swatches = ["Light", "Dark"].map(name => `<button type="button" class="na-swatch" data-tone="${name}" aria-pressed="${name === state.tone}"><i class="na-window na-${name.toLowerCase()}" aria-hidden="true"><i></i></i><span>${name}</span></button>`).join("");
    return `<h2>Appearance</h2><div class="na-setting-block"><h3>Window appearance</h3><div class="na-swatches">${swatches}</div></div><div class="na-setting-block na-switch-row"><span>Increase contrast</span>${toggle("contrast", state.contrast, "Increase contrast")}</div>`;
  }
  function toggle(key, enabled, label) {
    return `<button type="button" role="switch" class="na-toggle" data-setting="${key}" aria-checked="${enabled}" aria-label="${label}"></button>`;
  }
  function settingsPane(name, state) {
    if (name === "Appearance") return appearance(state);
    if (name === "Notifications") return `<h2>Notifications</h2><div class="na-notice-preview"><b>Calendar</b><p>${state.previews ? "Design review · 15 minutes from now" : "Notification"}</p></div><div class="na-setting-block na-switch-row"><span>Show previews</span>${toggle("previews", state.previews, "Show previews")}</div>`;
    return `<h2>Sound</h2><div class="na-sound-meter" aria-hidden="true">${[16,28,49,34,59,73,48,36,57,27,42,19].map(h=>`<i style="height:${h}%"></i>`).join("")}</div><div class="na-setting-block na-volume"><label>Alert volume <output>${state.volume}%</output><input aria-label="Alert volume" type="range" min="0" max="100" value="${state.volume}"></label></div>`;
  }
  function defaultSettings() { return { tone: "Light", contrast: false, previews: true, volume: 65 }; }
  specimens.porcelain = {
    title: "System settings",
    prompt: "Design a native preferences window for [product]. Set a narrow translucent section rail beside a quiet pane with a large title, paired miniature appearance previews and grouped switch rows. Use system sans, 8px spacing steps and subtle inset dividers. Selecting a section replaces the pane; controls visibly update the preview. On narrow screens turn the rail into a top selector.",
    html: `<div class="na-native na-settings" data-tone="Light"><aside class="na-setting-rail"><div class="na-lights" aria-hidden="true"><i></i><i></i><i></i></div><strong>Settings</strong><div class="na-section-list" role="group" aria-label="Settings sections">${settingsNav()}</div></aside><div class="na-setting-pane">${appearance(defaultSettings())}</div></div>`,
    mount(host) {
      const app = host.querySelector(".na-settings"), pane = app.querySelector(".na-setting-pane");
      const state = defaultSettings();
      let section = "Appearance";
      app.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.section) {
          section = b.dataset.section;
          app.querySelectorAll("[data-section]").forEach(item => item.setAttribute("aria-pressed", String(item === b)));
          pane.innerHTML = settingsPane(section, state);
        } else if (b.dataset.tone) {
          state.tone = app.dataset.tone = b.dataset.tone;
          pane.querySelectorAll("[data-tone]").forEach(item => item.setAttribute("aria-pressed", String(item === b)));
        } else if (b.dataset.setting) {
          const key = b.dataset.setting;
          state[key] = !state[key];
          b.setAttribute("aria-checked", String(state[key]));
          app.classList.toggle("na-contrast", state.contrast);
          if (key === "previews") pane.querySelector(".na-notice-preview p").textContent = state.previews ? "Design review · 15 minutes from now" : "Notification";
        }
      });
      app.addEventListener("input", e => {
        if (e.target.type !== "range") return;
        state.volume = Number(e.target.value);
        pane.querySelector("output").textContent = state.volume + "%";
        pane.querySelector(".na-sound-meter").style.setProperty("--volume", state.volume / 100);
      });
    }
  };

  const days = [
    ["Monday", "04", [["09:00","Project kickoff","Studio A"],["11:30","Type review","Workshop"],["14:00","Prototype lab","Studio B"]]],
    ["Tuesday","05", [["10:00","Editorial meeting","Studio A"],["13:15","Screen printing","Print room"]]],
    ["Wednesday","06", [["09:30","User interviews","Studio B"],["12:00","Working lunch","Courtyard"],["15:45","Motion critique","Screening room"]]],
    ["Thursday","07", [["10:30","Materials review","Sample library"],["14:30","Sound session","Listening room"]]],
    ["Friday","08", [["09:00","Open studio","Workshop"],["12:30","Team retrospective","Studio B"],["16:00","Weekly screening","Screening room"]]]
  ];
  const itemsFor = day => day[2].map(([time,name,place]) => `<li><time>${time}</time><div><strong>${name}</strong><span>${place}</span></div></li>`).join("");
  specimens.everyday = {
    title: "Studio calendar",
    prompt: "Build a week agenda for [product]. Use a five-day strip across the top; below, pair a large date stamp with a ruled timetable. Give every row a fixed time column and a stacked event name and location. Use navy ink, cobalt selection, warm white and plain sans. Clicking a day updates both the stamp and the agenda. Keep all weekdays reachable on mobile.",
    html: `<div class="na-native na-agenda"><div class="na-agenda-title"><h2>Studio calendar</h2><span>May 2026</span></div><div class="na-week" role="group" aria-label="Select weekday">${days.map(([day,num],i)=>`<button type="button" data-day="${i}" aria-label="${day}, May ${Number(num)}" aria-pressed="${i===0}"><span>${day.slice(0,3)}</span><b>${num}</b></button>`).join("")}</div><div class="na-day-body"><div class="na-date"><strong>04</strong><span>Monday</span></div><ol class="na-events">${itemsFor(days[0])}</ol></div></div>`,
    mount(host) {
      host.querySelector(".na-week").addEventListener("click", e => {
        const button=e.target.closest("[data-day]");
        if (!button) return;
        const day = days[Number(button.dataset.day)];
        host.querySelectorAll("[data-day]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        host.querySelector(".na-date strong").textContent = day[1];
        host.querySelector(".na-date span").textContent = day[0];
        host.querySelector(".na-events").innerHTML = itemsFor(day);
      });
    }
  };

  const folders = {
    Documents: [["Field notes","TXT","12 KB","Notes from the first day in the field."],["Launch brief","DOC","48 KB","A working outline for our spring release."],["Reading list","TXT","9 KB","Books and essays for the next studio session."]],
    Design: [["Grid study","FIG","214 KB","Columns and margins for the new issue."],["Colour index","ASE","32 KB","A palette of six inks for print."]],
    Archive: [["Winter review","PDF","138 KB","A record of the past season's work."],["Studio log","TXT","21 KB","The studio's archived weekly log."]]
  };
  function fileRows(folder) {
    return folders[folder].map(([name,kind,size],i)=>`<button type="button" data-file="${i}" aria-pressed="${i===0}"><i aria-hidden="true"></i><span>${name}</span><small>${size}</small></button>`).join("");
  }
  function fileDetails(file) {
    return `<div class="na-doc" aria-hidden="true"><i></i><b>${file[1]}</b></div><h3>${file[0]}</h3><small>${file[1]} · ${file[2]}</small><p>${file[3]}</p>`;
  }
  specimens.fluent = {
    title: "File explorer",
    prompt: "Make a desktop file browser for [product] with a folder tree, a compact selectable list, and a document inspector. Use 32–40px rows, thin separators, pale blue panes and a short blue selection bar. Switching folder updates the path, list and first preview; choosing a file updates its type, size and contents. Reflow the inspector below the list on small screens.",
    html: `<div class="na-native na-files"><header><i class="na-folder" aria-hidden="true"></i><h2>File explorer</h2></header><div class="na-explorer"><aside class="na-tree"><h3>Workspace</h3>${Object.keys(folders).map((name,i)=>`<button type="button" data-folder="${name}" aria-pressed="${i===0}"><i class="na-folder" aria-hidden="true"></i>${name}</button>`).join("")}</aside><div class="na-file-main"><p class="na-path">Workspace <span>›</span> <b>Documents</b></p><div class="na-file-head"><strong>Name</strong><span>Size</span></div><div class="na-rows">${fileRows("Documents")}</div></div><aside class="na-inspector">${fileDetails(folders.Documents[0])}</aside></div></div>`,
    mount(host) {
      let active = "Documents";
      host.querySelector(".na-explorer").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        let index = 0;
        if (b.dataset.folder) {
          active = b.dataset.folder;
          host.querySelectorAll("[data-folder]").forEach(el => el.setAttribute("aria-pressed", String(el === b)));
          host.querySelector(".na-path b").textContent = active;
          host.querySelector(".na-rows").innerHTML = fileRows(active);
        } else {
          index = Number(b.dataset.file);
          host.querySelectorAll("[data-file]").forEach(el => el.setAttribute("aria-pressed", String(el === b)));
        }
        host.querySelector(".na-inspector").innerHTML = fileDetails(folders[active][index]);
      });
    }
  };

  const tracks = [["Slow Signal","Iris Vale","4:12"],["Apricot Sky","Form Index","3:48"],["Velvet Circuit","Lumen Duo","2:56"],["Night Bus","Mira Grey","5:10"]];
  const trackRow = (id, place, active) => `<button type="button" data-track="${id}" aria-pressed="${active}"><small>${String(place + 1).padStart(2,"0")}</small><span><b>${tracks[id][0]}</b><em>${tracks[id][1]}</em></span><time>${tracks[id][2]}</time></button>`;
  specimens.material = {
    title: "Listening queue",
    prompt: "Design a listening queue for [product] using tonal Material surfaces. Pair oversized abstract album art with a numbered queue in an asymmetrical two-pane composition. Set track titles above artists; align durations at the right. Use rounded selection pills and one prominent 'Move to top' action. Selecting a track updates its cover and moving it immediately changes the order. Stack both panels on a phone.",
    html: `<div class="na-native na-music"><div class="na-record-side"><div class="na-album" data-cover="1" aria-hidden="true"><i></i><b></b><span></span></div><div class="na-record-title"><h2>Apricot Sky</h2><p>Form Index</p></div></div><div class="na-queue"><h3>Listening queue</h3><div class="na-tracks">${tracks.map((_,i)=>trackRow(i,i,i===1)).join("")}</div><button type="button" class="na-promote">↑ Move to top</button></div></div>`,
    mount(host) {
      const order = tracks.map((_,i)=>i);
      let choice = 1;
      const render = () => {
        host.querySelector(".na-tracks").innerHTML = order.map((id,i)=>trackRow(id,i,id===choice)).join("");
        host.querySelector(".na-album").dataset.cover = choice;
        host.querySelector(".na-record-title h2").textContent = tracks[choice][0];
        host.querySelector(".na-record-title p").textContent = tracks[choice][1];
        host.querySelector(".na-promote").disabled = choice === order[0];
      };
      host.querySelector(".na-queue").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.classList.contains("na-promote")) { order.splice(order.indexOf(choice),1); order.unshift(choice); }
        else choice = Number(b.dataset.track);
        render();
        host.querySelector(`[data-track="${choice}"]`).focus({preventScroll:true});
      });
    }
  };

  specimens.nord = {
    title: "Focus timer",
    prompt: "Design a quiet Nordic focus timer for [product]. Place a large serif countdown against open space, with a layered paper-cut landscape along the lower edge. Keep the session presets in a small ruled column and the primary start/pause control beside reset. Use pine, linen and sage, restrained borders and generous spacing. Support changing duration and pausing or resuming accurately; preserve legibility at phone width.",
    html: `<div class="na-native na-focus"><div class="na-focus-main"><h2>Focus session</h2><output class="na-clock" aria-label="Time remaining" aria-live="off">25:00</output><div class="na-focus-actions"><button type="button" data-timer="start">Start session</button><button type="button" data-timer="reset" disabled>Reset</button></div></div><aside class="na-presets"><h3>Duration</h3>${[15,25,45].map(n => `<button type="button" data-minutes="${n}" aria-pressed="${n === 25}"><span>${n} min</span><i aria-hidden="true"></i></button>`).join("")}</aside><div class="na-hills" aria-hidden="true"><i></i><b></b><span></span></div></div>`,
    mount(host) {
      let minutes = 25, remaining = minutes * 60000, deadline = null, interval = null;
      const display = host.querySelector(".na-clock"), start = host.querySelector('[data-timer="start"]'), reset = host.querySelector('[data-timer="reset"]');
      function stop() { clearInterval(interval); interval = null; deadline = null; }
      function paint() {
        if (deadline !== null) remaining = Math.max(0, deadline - Date.now());
        if (!remaining && deadline !== null) stop();
        const seconds = Math.ceil(remaining / 1000);
        display.value = String(Math.floor(seconds / 60)).padStart(2,"0") + ":" + String(seconds % 60).padStart(2,"0");
        start.textContent = deadline !== null ? "Pause" : remaining && remaining < minutes * 60000 ? "Resume" : "Start session";
        reset.disabled = deadline === null && remaining === minutes * 60000;
      }
      host.querySelector(".na-focus").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.minutes || b === reset) {
          stop();
          if (b.dataset.minutes) minutes = Number(b.dataset.minutes);
          remaining = minutes * 60000;
          host.querySelectorAll("[data-minutes]").forEach(el=>el.setAttribute("aria-pressed", String(Number(el.dataset.minutes) === minutes)));
        } else if (deadline !== null) { remaining = Math.max(0, deadline - Date.now()); stop(); }
        else { if (!remaining) remaining = minutes * 60000; deadline = Date.now() + remaining; interval = setInterval(paint, 200); }
        paint();
      });
      return stop;
    }
  };
})();

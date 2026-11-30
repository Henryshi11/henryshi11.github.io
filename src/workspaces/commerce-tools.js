(() => {
  "use strict";
  const tools = window.studioTools ||= {};
  const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
  const quantity = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 2 });
  const cad = cents => money.format(cents / 100);
  const text = value => String(value ?? "").trim();
  const cents = value => numeric(value, 100, 99999999);
  const whole = value => numeric(value, 1, 9999999);

  function numeric(value, scale, limit) {
    const raw = text(value);
    const pattern = scale === 1 ? /^\d+$/ : /^\d+(?:\.\d{1,2})?$/;
    if (!pattern.test(raw)) return null;
    const number = Number(raw);
    return number <= limit ? Math.round(number * scale) : null;
  }
  function realDate(value) {
    if (!/^\d{4}-\d\d-\d\d$/.test(value)) return false;
    const date = new Date(value + "T00:00:00Z");
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }
  function csv(rows) {
    return "\ufeff" + rows.map(row => row.map(cell => {
      let value = String(cell ?? "");
      if (/^\s*[=+@-]/.test(value)) value = "'" + value;
      return '"' + value.replaceAll('"', '""') + '"';
    }).join(",")).join("\r\n");
  }

  function quotesReport(state) {
    const need = whole(state.target);
    const candidates = [];
    const rows = state.quotes.map((q, index) => {
      const name = text(q.name);
      const pack = whole(q.pack), min = whole(q.min), price = cents(q.price), shipping = cents(q.delivery);
      const missing = [];
      if (!name) missing.push("supplier name");
      if (!pack) missing.push("units per case");
      if (min === null) missing.push("minimum cases");
      if (price === null) missing.push("case price");
      if (shipping === null) missing.push("delivery");
      if (!need) missing.push("required quantity");
      if (missing.length) return [name || "Quote " + (index + 1), "—", "—", "—", "—", "—", "—", "Check " + missing.join(", ")];
      const cases = Math.max(min, Math.ceil(need / pack));
      const delivered = cases * pack;
      const total = cases * price + shipping;
      if (!Number.isSafeInteger(total)) return [name, "—", "—", "—", "—", "—", "—", "Order too large to calculate"];
      candidates.push({ name, total });
      return [name, cases, delivered, delivered - need, cad(cases * price), cad(total), cad(total / delivered), "Complete"];
    });
    const best = Math.min(...candidates.map(q => q.total));
    const winners = candidates.filter(q => q.total === best);
    const complete = candidates.length === rows.length;
    const cheapest = winners.length ? (winners.length > 1 ? "Tied on delivered cost: " : "Lowest delivered cost: ") + winners.map(q => q.name).join(", ") + " at " + cad(best) + "." : "";
    const summary = candidates.length >= 2 ? cheapest + (complete ? "" : " Only complete quotes were ranked.") :
      candidates.length === 1 ? "One complete quote. Add another complete quote to compare delivered totals." : "Enter a target and at least one complete quote.";
    return { title: text(state.item) || "Supplier quote comparison", context: need ? "Required units: " + need + " · CAD before sales tax" : "CAD before sales tax",
      summary, headers: ["Supplier", "Order cases", "Units delivered", "Extra units", "Merchandise", "Delivered total", "Per delivered unit", "Terms"], rows };
  }

  const ledgerFields = [
    ["job", "Job / work order"], ["date", "Service date", "date"],
    ["qty", "Quantity (hours or visits)", "decimal"], ["rate", "Unit rate (CAD)", "decimal"]
  ];
  function evaluateLedger(entries, group, incomplete, side) {
    let total = 0, valid = 0;
    entries.forEach((line, index) => {
      const job = text(line.job), date = text(line.date), hours = numeric(line.qty, 100, 999999), rate = cents(line.rate);
      const issues = [];
      if (!job) issues.push("job ID");
      if (!realDate(date)) issues.push("date");
      if (hours === null || hours <= 0) issues.push("positive quantity");
      if (rate === null) issues.push("unit rate");
      if (issues.length) {
        incomplete.push([job || "Row " + (index + 1), date || "—", "—", "—", "—", "—", "—", side + " row " + (index + 1) + ": check " + issues.join(", ")]);
        return;
      }
      const amount = Math.round(hours * rate / 100);
      if (!Number.isSafeInteger(hours * rate) || !Number.isSafeInteger(total + amount)) {
        incomplete.push([job, date, "—", "—", "—", "—", "—", side + " row " + (index + 1) + ": amount too large"]); return;
      }
      const key = JSON.stringify([job.toLowerCase(), date]);
      if (!group.has(key)) group.set(key, { job, date, Invoice: [], Log: [] });
      group.get(key)[side].push({ hours, rate, amount });
      total += amount;
      valid++;
    });
    return { total, valid };
  }
  function summarizeLines(lines) {
    const seen = new Set(), rates = new Map();
    let units = 0, cost = 0, repeat = false;
    for (const line of lines) {
      const signature = line.hours + "@" + line.rate;
      if (seen.has(signature)) repeat = true;
      seen.add(signature);
      rates.set(line.rate, (rates.get(line.rate) || 0) + line.hours);
      units += line.hours;
      cost += line.amount;
    }
    return { units, cost, repeat, rates };
  }
  function invoiceReport(state) {
    const groups = new Map(), incomplete = [];
    const invoice = evaluateLedger(state.invoices, groups, incomplete, "Invoice");
    const logs = evaluateLedger(state.logs, groups, incomplete, "Log");
    let flagged = 0;
    const rows = [...groups.values()].sort((a,b) => a.date.localeCompare(b.date) || a.job.localeCompare(b.job)).map(g => {
      const a = summarizeLines(g.Invoice), b = summarizeLines(g.Log), notes = [];
      if (!g.Invoice.length) notes.push("Work log only");
      if (!g.Log.length) notes.push("Invoice only");
      if (g.Invoice.length && g.Log.length) {
        if (a.units !== b.units) notes.push("Quantity differs");
        if (a.rates.size !== b.rates.size || [...a.rates.keys()].some(rate => !b.rates.has(rate))) notes.push("Unit rate differs");
        else if (a.rates.size > 1 && [...a.rates].some(([rate, n]) => b.rates.get(rate) !== n)) notes.push("Quantity by rate differs");
        if (a.cost !== b.cost) notes.push("Amount differs");
      }
      if (a.repeat) notes.push("Possible repeated invoice line");
      if (b.repeat) notes.push("Possible repeated log line");
      if (notes.length) flagged++;
      return [g.job, g.date, g.Invoice.length ? quantity.format(a.units / 100) : "—", g.Log.length ? quantity.format(b.units / 100) : "—",
        g.Invoice.length ? cad(a.cost) : "—", g.Log.length ? cad(b.cost) : "—", cad(a.cost - b.cost), notes.join(" · ") || "Matched"];
    });
    return { title: text(state.batch) || "Invoice reconciliation", context: "Compared by job and service date · CAD before tax",
      summary: "Valid invoice lines: " + invoice.valid + ", " + cad(invoice.total) + ". Valid log lines: " + logs.valid + ", " + cad(logs.total) + ". Difference: " + cad(invoice.total - logs.total) + ". Groups to review: " + flagged + ". Incomplete lines excluded: " + incomplete.length + ".",
      headers: ["Job", "Date", "Invoice qty", "Logged qty", "Invoice", "Log value", "Difference", "Finding"], rows: [...rows, ...incomplete] };
  }

  const dispositions = ["Unreviewed", "Approved as printed", "Change requested", "Not applicable"];
  function compareCopy(expected, artwork) {
    const a = text(expected), b = text(artwork);
    if (!a && !b) return "No entries";
    if (!a) return "Specification missing";
    if (!b) return "Artwork missing";
    if (a === b) return "Same";
    if (a.replace(/\s+/g, " ") === b.replace(/\s+/g, " ")) return "Spacing differs";
    return "Text differs";
  }
  function labelReport(state) {
    let open = 0;
    const rows = state.labels.map((r, i) => {
      const check = compareCopy(r.expected, r.artwork);
      const decision = dispositions.includes(r.decision) ? r.decision : "Unreviewed";
      let progress = "Reviewed";
      if (!text(r.field) || !text(r.source)) progress = "Add field and source";
      else if (decision === "Unreviewed") progress = "Awaiting review";
      else if (decision === "Change requested") progress = "Open correction";
      else if (decision === "Approved as printed" && (!text(r.artwork) || !text(r.expected))) progress = "Incomplete evidence";
      else if (decision === "Not applicable" && !text(r.note)) progress = "Explain why";
      else if (decision === "Approved as printed" && check !== "Same" && !text(r.note)) progress = "Explain accepted difference";
      if (progress !== "Reviewed") open++;
      return [text(r.field) || "Field " + (i+1), r.lang || "Both", text(r.source) || "—", text(r.expected) || "—", text(r.artwork) || "—", check, decision, text(r.note) || "—", progress];
    });
    return { title: text(state.product) || "Label review packet", context: [text(state.revision) || "Revision unspecified", text(state.reviewer) ? "Reviewer: " + text(state.reviewer) : "Reviewer unassigned"].join(" · "),
      summary: "Fields reviewed: " + (rows.length-open) + " of " + rows.length + ". Still open: " + open + ". Compare against the identified source documents and route open questions to the reviewer.",
      headers: ["Field", "Language", "Source / artwork reference", "Specification", "Artwork transcription", "Comparison", "Decision", "Review note", "Status"], rows };
  }

  const configs = {
    "supplier-quotes": {
      intro: "Compare the cash required to buy the same target quantity. Use CAD and a common unit for every supplier. Enter zero when there is no minimum or delivery charge.",
      fields: [["item", "Item and unit (e.g. canned tomatoes, 796 mL tins)"], ["target", "Units required", "whole"]],
      lists: [{key:"quotes", name:"Supplier quotes", singular:"quote", fields:[["name","Supplier"],["pack","Units per case","whole"],["min","Minimum cases","whole"],["price","Price per case (CAD)","decimal"],["delivery","Delivery per order (CAD)","decimal"]]}],
      sample: {item:"796 mL tomato tins",target:"70",quotes:[
        {name:"Foothills Foods (example)",pack:"12",min:"1",price:"32.40",delivery:"18"},
        {name:"Bow Wholesale (example)",pack:"24",min:"4",price:"55.20",delivery:"0"},
        {name:"Prairie Pantry (example)",pack:"6",min:"2",price:"15.80",delivery:""}]},
      report: quotesReport
    },
    "invoice-match": {
      intro: "Enter invoice and work-log lines for the same batch. Use one billing unit throughout. Lines are grouped by job and date; repeated quantities at the same rate are flagged for review. Each line is rounded to the cent.",
      fields:[["batch","Client or billing batch"]],
      lists:[{key:"invoices",name:"Invoice lines",singular:"invoice line",fields:ledgerFields},{key:"logs",name:"Work-log lines",singular:"work-log line",fields:ledgerFields}],
      sample:{batch:"Example office cleaning · September",invoices:[
        {job:"N-114",date:"2026-09-08",qty:"3",rate:"42"},{job:"N-115",date:"2026-09-09",qty:"4",rate:"45"},
        {job:"N-117",date:"2026-09-10",qty:"1",rate:"50"},{job:"N-117",date:"2026-09-10",qty:"1",rate:"50"}],
        logs:[{job:"N-114",date:"2026-09-08",qty:"3",rate:"42"},{job:"N-115",date:"2026-09-09",qty:"3.5",rate:"42"},
          {job:"N-117",date:"2026-09-10",qty:"1",rate:"50"},{job:"N-118",date:"2026-09-11",qty:"2",rate:"45"}]},
      report:invoiceReport
    },
    "label-review":{
      intro:"Transcribe one language and field per row from the product specification and artwork. Reference the source page or panel. The packet tracks copy differences and reviewer decisions; regulatory sign-off requires a qualified reviewer.",
      fields:[["product","Product or SKU"],["revision","Artwork and specification revisions"],["reviewer","Reviewer"]],
      lists:[{key:"labels",name:"Artwork comparison",singular:"field",fields:[["field","Field name"],["lang","Language",["English","French","Both"]],["source","Source page and artwork panel"],
        ["expected","Specification text","area"],["artwork","Artwork transcription","area"],["decision","Reviewer decision",dispositions],["note","Review note","area"]]}],
      sample:{product:"Example pear sparkling drink · 355 mL",revision:"Spec v3 / artwork proof 2",reviewer:"",labels:[
        {field:"Product name",lang:"English",source:"Spec p.1 / front panel",expected:"Sparkling pear drink",artwork:"Sparkling pear drink",decision:"Approved as printed",note:"Checked proof 2."},
        {field:"Product name",lang:"French",source:"Spec p.1 / front panel",expected:"Boisson pétillante à la poire",artwork:"Boisson pétillante à la pomme",decision:"Change requested",note:"Artwork describes apple. Confirm corrected wording on the next proof."},
        {field:"Net quantity",lang:"Both",source:"Spec p.2 / front panel",expected:"355 mL",artwork:"350 mL",decision:"Unreviewed",note:""}]},
      report:labelReport
    }
  };

  function emptyRow(list) {
    return Object.fromEntries(list.fields.map(([key,,type]) => [key, Array.isArray(type) ? type[0] : ""]));
  }
  function emptyState(config) {
    const state = Object.fromEntries(config.fields.map(([key]) => [key,""]));
    for (const list of config.lists) state[list.key] = [emptyRow(list)];
    return state;
  }
  function restore(config, saved) {
    const state = emptyState(config);
    if (!saved || typeof saved !== "object") return state;
    for (const [key] of config.fields) state[key] = text(saved[key]);
    for (const list of config.lists) {
      if (!Array.isArray(saved[list.key])) continue;
      state[list.key] = saved[list.key].filter(row => row && typeof row === "object").map(row => {
        const result = emptyRow(list);
        for (const [key,,type] of list.fields) {
          const value = text(row[key]);
          if (!Array.isArray(type) || type.includes(value)) result[key] = value;
        }
        return result;
      });
    }
    return state;
  }
  function renderTool(id, root, ui) {
    const config = configs[id], escape = ui.esc, key = "commerce-v1-" + id;
    let state = restore(config, ui.load(key, null));
    let status = "";
    function fieldMarkup(def, value, group, index) {
      const [field,title,type] = def;
      const attrs = ' data-field="' + field + '" data-group="' + group + '" data-index="' + index + '"';
      let control;
      if (Array.isArray(type)) {
        control = '<select' + attrs + '>' + type.map(x => '<option' + (x === value ? " selected" : "") + '>' + escape(x) + '</option>').join("") + '</select>';
      } else if (type === "area") {
        control = '<textarea rows="3"' + attrs + '>' + escape(value) + '</textarea>';
      } else {
        const props = type === "date" ? 'type="date"' : type === "whole" || type === "decimal" ? 'type="text" inputmode="' + (type === "whole" ? "numeric" : "decimal") + '"' : 'type="text"';
        control = '<input ' + props + attrs + ' value="' + escape(value) + '">';
      }
      return '<label>' + escape(title) + control + '</label>';
    }
    function drawResult() {
      const report = config.report(state);
      root.querySelector(".commerce-result").innerHTML = '<h2>' + escape(report.title) + '</h2><p class="muted">' + escape(report.context) + '</p><p class="commerce-summary">' + escape(report.summary) + '</p>' +
        '<div class="commerce-scroll" role="region" tabindex="0" aria-label="Report table"><table><thead><tr>' + report.headers.map(h => '<th scope="col">' + escape(h) + '</th>').join("") + '</tr></thead><tbody>' +
        report.rows.map(row => '<tr>' + row.map((v,i) => i === 0 ? '<th scope="row">' + escape(v) + '</th>' : '<td>' + escape(v) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
    }
    function draw() {
      const intro = '<div class="print-hide"><p>' + escape(config.intro) + '</p><div class="actions"><button type="button" data-do="example">Load example</button><button type="button" data-do="save">Save on this device</button><button type="button" data-do="new">New worksheet</button></div><p class="muted" role="status" data-status>' + escape(status) + '</p></div>';
      const headerFields = '<div class="work-card print-hide commerce-fields">' + config.fields.map(f => fieldMarkup(f,state[f[0]],"top",0)).join("") + '</div>';
      const lists = config.lists.map(list => {
        const cards = state[list.key].map((row,i) => '<fieldset class="work-card"><legend>' + escape(list.singular + " " + (i+1)) + '</legend><div class="commerce-fields">' +
          list.fields.map(f => fieldMarkup(f,row[f[0]],list.key,i)).join("") + '</div><button class="commerce-remove" type="button" data-do="remove" data-group="' + list.key + '" data-index="' + i + '">Remove ' + escape(list.singular) + '</button></fieldset>').join("");
        return '<section class="print-hide commerce-list"><h2>' + escape(list.name) + '</h2>' + cards + '<button type="button" data-do="add" data-group="' + list.key + '">Add ' + escape(list.singular) + '</button></section>';
      }).join("");
      root.innerHTML = '<style>.commerce-app{min-width:0}.commerce-app label{display:grid;gap:.25rem;align-content:start}.commerce-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.75rem}.commerce-fields input,.commerce-fields textarea,.commerce-fields select{width:100%;min-width:0}.commerce-list{margin:1.4rem 0}.commerce-list fieldset{min-width:0;margin:.6rem 0;border:1px solid #c7cfc9;padding:.8rem}.commerce-list legend{text-transform:capitalize;padding:0 .4rem}.commerce-remove{margin-top:.6rem}.commerce-scroll{max-width:100%;overflow:auto}.commerce-summary{margin:.7rem 0}.commerce-app table{width:100%;border-collapse:collapse;font-size:.88rem}.commerce-app th,.commerce-app td{text-align:left;vertical-align:top;padding:.45rem;border-bottom:1px solid #bdc9c4;overflow-wrap:anywhere}.commerce-app th{font-weight:650}.commerce-result{min-width:0}@media print{.commerce-app .print-hide{display:none!important}.commerce-scroll{overflow:visible}.commerce-app table{font-size:8pt;table-layout:fixed}.commerce-app th,.commerce-app td{padding:2pt}}</style>' +
        '<div class="commerce-app work-form">' + intro + headerFields + lists + '<section class="output commerce-result"></section><div class="actions print-hide"><button type="button" class="primary" data-do="export">Download report CSV</button><button type="button" data-do="print">Print report</button></div></div>';
      drawResult();
    }
    function edit(event) {
      const target = event.target, field = target.dataset.field;
      if (!field) return;
      const group = target.dataset.group, index = Number(target.dataset.index);
      const row = group === "top" ? state : state[group][index];
      if (group === "labels" && ["field","lang","source","expected","artwork"].includes(field) && row[field] !== target.value) {
        row.decision = "Unreviewed";
        root.querySelector('[data-group="labels"][data-index="' + index + '"][data-field="decision"]').value = "Unreviewed";
      }
      row[field] = target.value;
      status = "";
      root.querySelector("[data-status]").textContent = "";
      drawResult();
    }
    root.addEventListener("input",edit);
    root.addEventListener("change",edit);
    root.addEventListener("click", event => {
      const button = event.target.closest("button[data-do]");
      if (!button || !root.contains(button)) return;
      const task = button.dataset.do;
      const list = config.lists.find(l => l.key === button.dataset.group);
      if (task === "add" || task === "remove") {
        if (task === "add") state[list.key].push(emptyRow(list));
        else state[list.key].splice(Number(button.dataset.index), 1);
        status = "";
        draw();
        const focus = task === "add" ? root.querySelector('[data-group="' + list.key + '"][data-index="' + (state[list.key].length-1) + '"][data-field]') : root.querySelector('[data-do="add"][data-group="' + list.key + '"]');
        focus?.focus();
      } else if (task === "example" || task === "new") {
        if (JSON.stringify(state) !== JSON.stringify(emptyState(config)) && !window.confirm("Replace the current worksheet? A saved draft is kept until you save again.")) return;
        state = task === "example" ? restore(config,config.sample) : emptyState(config);
        status = task === "example" ? "Illustrative example loaded." : "Blank worksheet ready.";
        draw();
      } else if (task === "save") {
        try {
          ui.save(key,state);
          const restored = ui.load(key,null);
          status = JSON.stringify(restored) === JSON.stringify(state) ? "Draft saved on this device." : "This browser could not save the draft. Download the report to keep a copy.";
        } catch { status = "This browser could not save the draft. Download the report to keep a copy."; }
        root.querySelector("[data-status]").textContent = status;
      } else if (task === "print") ui.print();
      else if (task === "export") {
        const report = config.report(state);
        ui.download(id + "-report.csv", csv([[report.title],[report.context],[report.summary],[],report.headers,...report.rows]), "text/csv;charset=utf-8");
      }
    });
    draw();
  }
  for (const id of Object.keys(configs)) tools[id] = (root, ui) => renderTool(id, root, ui);
})();

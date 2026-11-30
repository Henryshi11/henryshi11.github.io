(() => {
  "use strict";
  const tools = window.studioTools ||= {};
  const day = 86400000;
  function localDate(offset = 0) {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  }
  function daysBetween(start, end) {
    return Math.round((Date.parse(end + "T00:00:00Z") - Date.parse(start + "T00:00:00Z")) / day);
  }
  function renewal(row, meta) {
    if (!row.expires) return { rank: 0, label: "Expiry missing" };
    const days = daysBetween(meta.asOf || localDate(), row.expires);
    if (!Number.isFinite(days)) return { rank: 0, label: "Check expiry date" };
    const duration = Math.abs(days) + (Math.abs(days) === 1 ? " day" : " days");
    if (days < 0) return { rank: 1, label: "Expired " + duration + " ago" };
    if (days === 0) return { rank: 2, label: "Expires today" };
    if (days <= Number(meta.horizon || 30)) return { rank: 2, label: "Due in " + duration };
    return { rank: 3, label: "Outside review window" };
  }
  function cleanStatus(row) {
    return { rank: row.status === "Accepted" ? 1 : 0, label: row.status || "To inspect" };
  }
  function bidStatus(row, meta) {
    if (row.status === "Checked") return { rank: 3, label: "Checked" };
    const due = row.due || meta.closes;
    if (due && due < localDate()) return { rank: 0, label: "Past listed due date" };
    return row.status === "Question open" ? { rank: 1, label: "Question open" } : { rank: 2, label: "To check" };
  }
  function evidenceStatus(row) {
    const observed = Boolean(row.before && row.after);
    const photos = Number(Boolean(row.beforePhoto)) + Number(Boolean(row.afterPhoto));
    if (!observed) return { rank: 0, label: "Observation missing" };
    if (photos < 2) return { rank: 1, label: photos ? "One photo missing" : "Both photos missing" };
    return { rank: 2, label: "Paired record" };
  }
  function field(key, label, type = "text", extra = {}) { return { key, label, type, ...extra }; }
  const configurations = {
    "contractor-renewals": {
      title: "Renewal review", singular: "document", plural: "documents",
      intro: "Add each person or supplier and their document. The review puts missing dates and expired documents first.",
      meta: [field("company", "Company or job"), field("asOf", "Review date", "date", { initial: localDate }), field("horizon", "Upcoming window (days)", "select", { options: ["7","14","30","60","90"], initial: "30" })],
      fields: [field("holder","Worker or supplier","text",{required:true}),field("document","Certificate or insurance type","text",{required:true}),field("expires","Expiry date","date"),field("owner","Person following up"),field("progress","Follow-up status","select",{options:["To contact","Requested","File received"]}),field("notes","Renewal notes","textarea")],
      sampleMeta: { company: "Example Mechanical" },
      sample: () => [
        { holder:"Example subcontractor",document:"Liability insurance",owner:"Office coordinator",progress:"Requested",expires:localDate(5) },
        { holder:"Crew member B",document:"Lift training record",owner:"Site lead",progress:"To contact",expires:"" },
        { holder:"Crew member C",document:"Equipment orientation",owner:"Site lead",progress:"File received",expires:localDate(75) }
      ],
      status:renewal, heading:r=>r.holder+" · "+r.document, attention:s=>s.rank<3,
      attentionTitle:"Follow-up list", clear:"No expiry dates currently need follow-up.",
      sort:(a,b)=>(a.expires||"").localeCompare(b.expires||"")
    },
    "cleaning-handover": {
      title:"Cleaning handover", singular:"area", plural:"areas",
      intro:"Record the crew’s findings for each area. The printable handover starts with unresolved work, then lists each area and its photo.",
      meta:[field("site","Site or customer"),field("date","Service date","date",{initial:localDate}),field("crew","Crew or supervisor"),field("reviewer","Site reviewer")],
      fields:[field("area","Room or area","text",{required:true}),field("status","Inspection result","select",{options:["To inspect","Follow-up needed","Accepted"]}),field("checks","Work checked","textarea"),field("exception","Exception or action required","textarea"),field("owner","Follow-up owner"),field("photo","Area photo","photo")],
      sampleMeta:{site:"Example office suite",crew:"Evening crew",reviewer:"Facilities lead"},
      sample:()=>[{area:"Reception",status:"Accepted",checks:"Glass, entrance mat and counter checked."},{area:"Staff kitchen",status:"Follow-up needed",checks:"Floors and counters complete.",exception:"Wipe marks on the refrigerator door.",owner:"Evening supervisor"}],
      status:cleanStatus,heading:r=>r.area,attention:s=>s.rank===0,attentionTitle:"Open work",clear:"Every recorded area has been accepted."
    },
    "bid-packet": {
      title:"Bid review sheet", singular:"requirement", plural:"requirements",
      intro:"Paste tender text to find candidate requirements or add them by hand. Check each item against its source and assign an owner.",
      meta:[field("project","Tender or project"),field("closes","Submission date","date"),field("closingTime","Closing time and time zone"),field("reviewer","Reviewed by")],
      fields:[field("requirement","Requirement or attachment","textarea",{required:true}),field("source","Source page or section"),field("owner","Assigned to"),field("due","Item due date","date"),field("status","Review status","select",{options:["To check","Question open","Checked"]}),field("notes","Open question or review note","textarea")],
      sampleMeta:{project:"Example office refit",closes:localDate(16),closingTime:"14:00 Mountain time"},
      sample:()=>[{requirement:"Include the signed pricing schedule.",source:"Page 4, §2.1",owner:"Estimator",due:localDate(11),status:"Checked"},{requirement:"Submit two comparable project references.",source:"Page 7, §4",owner:"Bid coordinator",due:localDate(9),status:"Question open",notes:"Can a recently completed maintenance contract be included?"}],
      status:bidStatus,heading:r=>r.requirement,attention:s=>s.rank<3,attentionTitle:"Items to resolve",clear:"All listed requirements have been checked.",
      sort:(a,b)=>(a.due||"9999").localeCompare(b.due||"9999")
    },
    "property-handover": {
      title:"Property condition record",singular:"room record",plural:"room records",
      intro:"Pair move-in and move-out observations for each room or surface. The report flags missing observations and missing photographs.",
      meta:[field("property","Property or unit"),field("beforeDate","Move-in inspection date","date"),field("afterDate","Move-out inspection date","date"),field("reviewer","Recorded by")],
      fields:[field("room","Room and item","text",{required:true}),field("before","Move-in observation","textarea"),field("after","Move-out observation","textarea"),field("beforePhoto","Move-in photo","photo"),field("afterPhoto","Move-out photo","photo"),field("managerNotes","Manager’s comments","textarea"),field("occupantNotes","Occupant’s comments","textarea")],
      sampleMeta:{property:"Example unit 12",beforeDate:localDate(-182),afterDate:localDate(),reviewer:"Property coordinator"},
      sample:()=>[{room:"Entry · north wall",before:"One small scuff next to the switch.",after:"Same small scuff visible.",occupantNotes:"Present at the start of the tenancy."},{room:"Kitchen · countertop",before:"Edges and surface clear.",after:"",managerNotes:"Return to photograph the work surface in daylight."}],
      status:evidenceStatus,heading:r=>r.room,attention:s=>s.rank<2,attentionTitle:"Missing evidence",clear:"All rooms have paired notes and photos."
    }
  };

  function candidateRequirements(text, defaultSource) {
    let page = "";
    const result = [];
    const seen = new Set();
    for (const sourceLine of text.split(/\r?\n/)) {
      let line = sourceLine.trim();
      const marker = line.match(/^(?:page|p\.)\s*(\d+)(?:\s+of\s+\d+)?(?:\s*[:|—-]\s*|\s*$)/i);
      if (marker) {
        page = "Page " + marker[1];
        line = line.slice(marker[0].length).trim();
      }
      if (!line || !/\b(must|shall|submit|include|provide|attach(?:ment)?|mandatory|required|deadline|due|enclose|complete and sign)\b/i.test(line)) continue;
      const source = [defaultSource, page].filter(Boolean).join(" · ");
      const key = source + "\n" + line.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      result.push({requirement:line,source,status:"To check"});
    }
    return result;
  }
  const safeImage = value => typeof value === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(value);
  async function resizedPhoto(file) {
    if (file.size > 20 * 1024 * 1024) throw Error("Choose a photo under 20 MB.");
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((resolve,reject) => {
        img.onload = resolve;
        img.onerror = () => reject(Error("This photo could not be read. Choose a JPEG, PNG or WebP file."));
        img.src = url;
      });
      const scale = Math.min(1, 1024 / Math.max(img.width,img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0,canvas.width,canvas.height);
      return canvas.toDataURL("image/jpeg",.74);
    } finally { URL.revokeObjectURL(url); }
  }
  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g,'""') + '"';
  }
  function controls(defs, data, esc) {
    return defs.map(f => {
      const value = data[f.key] || "";
      const attr = ' name="'+f.key+'"' + (f.required ? ' required' : '');
      let input;
      if (f.type === "textarea") input = '<textarea rows="2" maxlength="16000"'+attr+'>'+esc(value)+'</textarea>';
      else if (f.type === "select") input = '<select'+attr+'>'+f.options.map(o=>'<option'+(o===value?' selected':'')+'>'+esc(o)+'</option>').join("")+'</select>';
      else if (f.type === "photo") input = '<input type="file" accept="image/jpeg,image/png,image/webp"'+attr+'>';
      else input = '<input type="'+f.type+'" maxlength="500"'+attr+' value="'+esc(value)+'">';
      let markup = '<label>'+esc(f.label)+input+'</label>';
      if (f.type === "photo" && safeImage(value)) markup += '<label class="field-check"><input type="checkbox" name="remove-'+f.key+'"> Remove saved '+esc(f.label.toLowerCase())+'</label>';
      return '<div class="field-control">'+markup+'</div>';
    }).join("");
  }
  const styles = `<style>
    .field-suite .field-controls,.field-suite .evidence-pair {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:.8rem 1rem}
    .field-suite .field-control label,.field-suite .field-source label{display:grid;gap:.23rem;font-weight:600}
    .field-suite .field-control input,.field-suite .field-control textarea,.field-suite .field-control select,.field-suite .field-source textarea,.field-suite .field-source input{font:inherit;max-width:100%;width:100%;min-width:0;padding:.48rem;border:1px solid #8a9a96;border-radius:.25rem;background:white;color:#243538}
    .field-suite .field-control .field-check{display:flex;align-items:center;font-size:.85rem;font-weight:400}
    .field-suite .field-check input{width:auto}
    .field-suite .actions{display:flex;gap:.55rem;flex-wrap:wrap;align-items:center;margin-block:.8rem}
    .field-suite .field-source{margin:1rem 0}.field-suite .field-source summary{cursor:pointer;font-weight:bold}
    .field-suite .field-source textarea{min-height:7rem}.field-suite .field-output{margin-top:1.2rem;overflow-wrap:anywhere}
    .field-suite .field-output h3,.field-suite .field-output h4{margin-block:.5rem}
    .field-suite .field-rows{display:grid;gap:.75rem}.field-suite .field-row{border-top:1px solid #b9c6bf;padding-block:.75rem}
    .field-suite .field-row h4{font-size:1.15rem}.field-suite .field-tag{font:600 .78rem/1.5 system-ui;color:#294b48;background:#e5efeb;padding:.22rem .45rem;display:inline-block}
    .field-suite .field-row dl{display:grid;grid-template-columns:minmax(6rem,.45fr) minmax(0,1fr);gap:.1rem .8rem}
    .field-suite dt{font-weight:600}.field-suite dd{margin:0;white-space:pre-wrap}.field-suite .evidence-pair{margin-block:.7rem}
    .field-suite figure{margin:0}.field-suite img{width:auto;max-width:100%;max-height:15rem;display:block}.field-suite figcaption{font-size:.85rem}
    .field-suite .field-attention{background:#edf1e9;border-left:3px solid #637b63;padding:.7rem 1rem}
    .field-suite .field-attention ul{margin:.2rem 0;padding-left:1.2rem}
    @media print{.field-suite .print-hide{display:none!important}.field-suite .field-row{break-inside:avoid}.field-suite .evidence-pair{grid-template-columns:1fr 1fr}.field-suite img{max-height:50mm}}
  </style>`;
  function mount(root, ui, id) {
    const cfg = configurations[id], esc = ui.esc;
    const key = "field-tools-v1-" + id;
    const initialMeta = Object.fromEntries(cfg.meta.map(f => [f.key, typeof f.initial === "function" ? f.initial() : f.initial || ""]));
    const cached = ui.load(key, null);
    const meta = {...initialMeta,...(cached?.meta || {})};
    let rows = Array.isArray(cached?.rows) ? cached.rows.filter(r => r && typeof r === "object") : [];
    let sample = Boolean(cached?.sample), editing = -1, pending = false;
    root.innerHTML = '<div class="field-suite">'+styles+'<div class="print-hide"><p>'+esc(cfg.intro)+'</p>'+
      '<div class="actions"><button type="button" data-example>Load example</button><button type="button" data-clear hidden>Clear report</button><span class="muted" data-save role="status"></span></div>'+
      '<section class="work-card"><h2>Report details</h2><div data-meta class="field-controls"></div></section>'+
      (id === "bid-packet" ? '<details class="work-card field-source"><summary>Find requirements in pasted text</summary><label>Document or section<input data-source maxlength="150" placeholder="e.g. Invitation to bid"></label><label>Tender excerpt<textarea data-excerpt maxlength="100000" placeholder="Page 4&#10;The bidder must include a signed pricing schedule."></textarea></label><button type="button" data-extract>Add candidate requirements</button><p data-extract-status role="status"></p></details>' : '')+
      '<form class="work-card work-form" data-row-form><h2 data-form-heading></h2><div class="field-controls" data-fields></div><div class="actions"><button class="primary" type="submit" data-submit></button><button type="button" data-cancel hidden>Cancel edit</button></div><p role="status" data-error></p></form></div>'+
      '<section class="output field-output" data-output aria-label="Report preview"></section></div>';
    const select = selector => root.querySelector(selector);
    const form = select("[data-row-form]");
    const notice = select("[data-save]");
    function persist() {
      try {
        ui.save(key,{ meta, rows, sample });
        const stored = ui.load(key,null);
        if (!stored || JSON.stringify(stored)!==JSON.stringify({meta,rows,sample})) throw Error();
        notice.textContent = "Saved on this device.";
      } catch {
        notice.textContent = "This browser could not save the latest changes. Print the report before leaving.";
      }
    }
    select("[data-meta]").innerHTML = controls(cfg.meta,meta,esc);
    function editor() {
      const current = rows[editing] || {};
      select("[data-fields]").innerHTML = controls(cfg.fields,current,esc);
      select("[data-form-heading]").textContent = (editing<0?"Add ":"Edit ")+cfg.singular;
      select("[data-submit]").textContent = editing<0?"Add to report":"Save changes";
      select("[data-cancel]").hidden = editing<0;
      select("[data-error]").textContent = "";
    }
    function pairs(fields, values) {
      return fields.filter(f=>values[f.key]).map(f=>'<dt>'+esc(f.label)+'</dt><dd>'+esc(values[f.key])+'</dd>').join("");
    }
    function render() {
      const out = select("[data-output]");
      const ordered = rows.map((row,i)=>({row,i,s:cfg.status(row,meta)}))
        .sort((a,b)=>a.s.rank-b.s.rank || (cfg.sort ? cfg.sort(a.row,b.row) : 0) || a.i-b.i);
      const open = ordered.filter(r=>cfg.attention(r.s));
      const existing = rows.length>0 || cfg.meta.some(f=>meta[f.key]!==initialMeta[f.key]);
      select("[data-example]").hidden = existing || sample;
      select("[data-clear]").hidden = !existing && !sample;
      const summary = !rows.length ? "Add the first "+cfg.singular+" to start the report." : cfg.clear;
      const action = '<div class="actions print-hide"><button type="button" data-print>Print / save PDF</button><button type="button" data-csv>Download CSV</button></div>';
      out.innerHTML = '<h2>'+esc(cfg.title)+'</h2>'+(sample?'<p class="muted">Illustrative example</p>':'')+
        '<dl>'+pairs(cfg.meta,meta)+'</dl><div class="field-attention"><h3>'+esc(cfg.attentionTitle)+'</h3>'+
        (open.length ? '<ul>'+open.map(({row,s})=>'<li>'+esc(cfg.heading(row))+' · '+esc(s.label)+'</li>').join("")+'</ul>':'<p>'+esc(summary)+'</p>')+'</div>'+
        (rows.length ? action+'<h3>All '+cfg.plural+' ('+rows.length+')</h3>' : '')+
        '<div class="field-rows">'+ordered.map(({row,i,s})=>{
          const images = cfg.fields.filter(f=>f.type==="photo").map(f=>{
            if (!safeImage(row[f.key])) return "";
            return '<figure><img src="'+row[f.key]+'" alt="'+esc(f.label+" for "+cfg.heading(row))+'"><figcaption>'+esc(f.label)+'</figcaption></figure>';
          }).join("");
          return '<article class="field-row"><h4>'+esc(cfg.heading(row))+'</h4><span class="field-tag">'+esc(s.label)+'</span>'+
            '<dl>'+pairs(cfg.fields.filter(f=>f.type!=="photo"),row)+'</dl>'+(images?'<div class="evidence-pair">'+images+'</div>':'')+
            '<div class="actions print-hide"><button type="button" data-edit="'+i+'">Edit</button><button type="button" data-remove="'+i+'">Remove</button></div></article>';
        }).join("")+'</div>';
    }
    select("[data-meta]").addEventListener("input", e=>{
      if (!e.target.name) return;
      meta[e.target.name]=e.target.value; persist(); render();
    });
    form.addEventListener("submit",async e=>{
      e.preventDefault();
      if (pending) return;
      const row = {...(rows[editing] || {})};
      pending = true; select("[data-submit]").disabled = true;
      try {
        for (const f of cfg.fields) {
          const input=form.elements.namedItem(f.key);
          if (f.type === "photo") {
            if (input.files[0]) row[f.key]=await resizedPhoto(input.files[0]);
            else if (form.elements.namedItem("remove-"+f.key)?.checked) delete row[f.key];
          } else {
            row[f.key]=input.value.trim();
            if (f.required && !row[f.key]) {input.focus(); throw Error("Enter "+f.label.toLowerCase()+".");}
          }
        }
        if (editing<0) rows.push(row); else rows[editing]=row;
        editing=-1;persist();editor();render();
      } catch (err) { select("[data-error]").textContent = err.message; }
      finally { pending=false; select("[data-submit]").disabled=false; }
    });
    select(".field-suite").addEventListener("click", e=>{
      const btn=e.target.closest("button");
      if (!btn || pending) return;
      if (btn.hasAttribute("data-example")) {
        if (rows.length) return;
        rows=cfg.sample();Object.assign(meta,initialMeta,cfg.sampleMeta);sample=true;editing=-1;
        select("[data-meta]").innerHTML=controls(cfg.meta,meta,esc);persist();editor();render();
      } else if (btn.hasAttribute("data-clear")) {
        if (!window.confirm("Clear all saved entries for this report on this device?")) return;
        rows=[];Object.assign(meta,initialMeta);sample=false;editing=-1;
        select("[data-meta]").innerHTML=controls(cfg.meta,meta,esc);persist();editor();render();
      } else if (btn.hasAttribute("data-cancel")) {editing=-1;editor();}
      else if (btn.hasAttribute("data-edit")) {
        editing=Number(btn.dataset.edit);editor();form.querySelector("input,textarea,select")?.focus();
      } else if (btn.hasAttribute("data-remove")) {
        const i=Number(btn.dataset.remove);
        if (!window.confirm("Remove this "+cfg.singular+" from the report?")) return;
        rows.splice(i,1);
        if (editing===i) {editing=-1;editor();} else if (editing>i) editing--;
        persist();render();
      } else if (btn.hasAttribute("data-print")) ui.print();
      else if (btn.hasAttribute("data-csv")) {
        const headers=[...cfg.meta.map(f=>f.label),...cfg.fields.map(f=>f.label),"Review result"];
        const data=rows.map(r=>[...cfg.meta.map(f=>meta[f.key]||""),...cfg.fields.map(f=>f.type==="photo"?(safeImage(r[f.key])?"Attached":"Missing"):r[f.key]),cfg.status(r,meta).label]);
        ui.download(id+".csv","\uFEFF"+[headers,...data].map(line=>line.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
      } else if (btn.hasAttribute("data-extract")) {
        const source=select("[data-source]").value.trim();
        const found=candidateRequirements(select("[data-excerpt]").value,source);
        const additions=found.filter(c=>!rows.some(r=>r.requirement===c.requirement && r.source===c.source));
        rows.push(...additions);persist();render();
        select("[data-extract-status]").textContent=additions.length ? additions.length+" candidate(s) added. Review the wording and page references below." : "No new candidates found. You can add any requirement by hand.";
      }
    });
    editor();render();
  }
  for (const id of Object.keys(configurations)) tools[id] = (root,ui) => mount(root,ui,id);
})();

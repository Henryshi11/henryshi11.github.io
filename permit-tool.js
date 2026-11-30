(() => {
  "use strict";
  const api = "https://data.calgary.ca/resource/c2es-76ed.json";
  const catalogue = "https://data.calgary.ca/d/c2es-76ed";
  const fields = ["permitnum","issueddate","statuscurrent","permitclassgroup","permitclassmapped","permitclass","workclass","communityname","estprojectcost"];
  const cap = 1000;
  const cad = new Intl.NumberFormat("en-CA", {style:"currency", currency:"CAD", maximumFractionDigits:0});

  // Historical examples from City of Calgary Open Data, Building Permits (c2es-76ed).
  const archive = [
    ["BP2023-21956","2024-02-22","Completed","3402 - Office","Alteration","BELTLINE","324000"],
    ["BP2023-19979","2024-02-12","Completed","3106 - Retail Shop","Alteration","RAMSAY",""],
    ["BP2023-20704","2024-01-08","Completed","3402 - Office","Alteration","DOWNTOWN COMMERCIAL CORE","96078"],
  ].map(([permitnum,issueddate,statuscurrent,permitclass,workclass,communityname,estprojectcost]) =>
    ({permitnum,issueddate,statuscurrent,permitclassgroup:"Commercial",permitclassmapped:"Non-Residential",permitclass,workclass,communityname,estprojectcost}));

  function dateOnly(value) {
    const text = String(value || "").trim();
    const iso = /^(\d{4}-\d{2}-\d{2})(?:$|[ T])/.exec(text);
    const mdy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:$|[ T])/.exec(text);
    const date = iso ? iso[1] : mdy ? [mdy[3],mdy[1].padStart(2,"0"),mdy[2].padStart(2,"0")].join("-") : "";
    const instant = Date.parse(date + "T00:00:00Z");
    return Number.isFinite(instant) && new Date(instant).toISOString().slice(0,10) === date ? date : "";
  }
  function today() {
    const parts = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Edmonton",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts();
    const ids = Object.fromEntries(parts.map(part => [part.type,part.value]));
    return [ids.year,ids.month,ids.day].join("-");
  }
  function shift(date, days) {
    return new Date(Date.parse(date + "T00:00:00Z") + days * 86400000).toISOString().slice(0,10);
  }
  function eligible(row) {
    return /^commercial$/i.test(String(row.permitclassgroup).trim()) &&
      /^non[- ]residential$/i.test(String(row.permitclassmapped).trim()) &&
      /^BP\d{4}-\d{3,8}$/i.test(String(row.permitnum).trim()) && dateOnly(row.issueddate);
  }
  function tradeFits(row,trade) {
    if (trade === "all") return true;
    const work = row.workclass || "";
    if (!/new|addition|alteration|improvement|renovat/i.test(work)) return false;
    return trade === "clean" || /retail|store|shop|salon|restaurant|bank|clinic|market|cafe|caf[eé]|pharmacy|fitness/i.test(row.permitclass || "");
  }
  function sourceRecord(number) {
    const url = new URL(api);
    url.search = new URLSearchParams({permitnum:number, $select:fields.join(",")});
    return url.href;
  }
  function readCsv(text) {
    // City exports include quoted commas, embedded newlines and escaped double quotes.
    const rows = [];
    let record = [], value = "", quoted = false;
    text = text.replace(/^\uFEFF/,"");
    for (let i=0; i<text.length; i++) {
      const ch = text[i];
      if (ch === '"') {
        if (quoted && text[i+1] === '"') { value += '"'; i++; }
        else quoted = !quoted;
      } else if (ch === "," && !quoted) { record.push(value); value = ""; }
      else if ((ch === "\n" || ch === "\r") && !quoted) {
        record.push(value); if (record.some(s=>s.trim())) rows.push(record);
        record = []; value = "";
        if (ch === "\r" && text[i+1] === "\n") i++;
      } else value += ch;
    }
    if (quoted) throw Error("Check the quotation marks in the CSV.");
    record.push(value); if (record.some(s=>s.trim())) rows.push(record);
    const headers=(rows.shift() || []).map(h=>h.toLowerCase().replace(/[^a-z0-9]/g,""));
    for (const key of ["permitnum","issueddate","permitclassgroup","permitclassmapped"]) {
      if (!headers.includes(key)) throw Error("The City CSV must include PermitNum, IssuedDate, PermitClassGroup and PermitClassMapped.");
    }
    return rows.map(cols=>Object.fromEntries(fields.map(k=>[k,(cols[headers.indexOf(k)]||"").trim()])));
  }
  function csvCell(value) {
    let s=String(value ?? "");
    if (/^\s*[=+@\-]/.test(s)) s="'"+s;
    return '"' + s.replace(/"/g,'""') + '"';
  }
  window.studioTools["permit-watch"] = function(root,ui) {
    const esc=ui.esc;
    root.innerHTML = `
      <section class="work-card">
        <h2>Commercial permit shortlist</h2>
        <p>Review recently issued Calgary permits by trade and community. A permit records work authorized by the City. Confirm the project stage and purchasing opportunity with the business.</p>
        <div class="work-grid work-form print-hide">
          <label>Trade interest<select id="pw-trade"><option value="all">All commercial work</option><option value="clean">Construction cleaning</option><option value="sign">Storefront signage</option></select></label>
          <label>Issued within<select id="pw-days"><option value="7">7 days</option><option value="30" selected>30 days</option><option value="90">90 days</option></select></label>
          <label>Community<input id="pw-area" type="search" placeholder="e.g. Beltline"></label>
          <label>Status<select id="pw-status"><option value="all">All recorded statuses</option><option value="active">Exclude closed records</option></select></label>
        </div>
        <div class="actions print-hide"><button class="primary" type="button" id="pw-live">Load current permits</button>
          <button type="button" id="pw-archive">View historical examples</button><button id="pw-export" type="button" disabled>Export matches (CSV)</button></div>
        <details class="print-hide"><summary>Import a City CSV</summary><p>Export a filtered file from <a href="${catalogue}" target="_blank" rel="noopener">Open Calgary</a>. Include permit number, issue date and both class fields. Files up to 10 MB are read in this tab. The date window ends on the newest eligible issue date in the file.</p>
          <label>Permit data <input id="pw-file" type="file" accept=".csv,text/csv"></label></details>
      </section>
      <p id="pw-message" role="status"></p><section class="work-card output" aria-label="Permit results">
        <h2 id="pw-title">Historical examples</h2><p id="pw-context" class="muted"></p><p id="pw-count" aria-live="polite"></p><div id="pw-rows"></div>
      </section><p class="muted">Source: City of Calgary, <a href="${catalogue}" target="_blank" rel="noopener">Building Permits (c2es-76ed)</a>, under the <a href="https://data.calgary.ca/d/u45n-7awa" target="_blank" rel="noopener">Open Calgary terms</a>. Only records classified both Commercial and Non-Residential are eligible. Estimates refer to the full construction project.</p>`;
    const el=id=>root.querySelector("#pw-"+id);
    let rows=[], shown=[], mode="", anchor="", request=0, controller, checked="", importLabel="", capped=false, liveDays="";
    function render() {
      const days=Number(el("days").value), start=shift(anchor,-days+1), trade=el("trade").value;
      const area=el("area").value.trim().toUpperCase(), active=el("status").value === "active";
      shown=rows.filter(r=>r.issueddate>=start && r.issueddate<=anchor && tradeFits(r,trade) &&
        (r.communityname||"").toUpperCase().includes(area) && (!active || !/completed|closed|cancelled|canceled|revoked|expired|refused|withdrawn/i.test(r.statuscurrent || "")));
      el("title").textContent=mode==="archive"?"Historical examples":mode==="live"?"City permit results":"Imported permit results";
      el("context").textContent=(mode==="archive"?"Archived City records. These completed projects illustrate the report. ":
        mode==="live"?"City feed checked "+checked+". ":"File: "+importLabel+". ")+"Issue-date window: "+start+" to "+anchor+"."+
        (capped?" Showing the newest "+cap+" commercial records in this window. Shorten the period for a smaller source set.":"");
      el("count").textContent=shown.length+(shown.length===1?" matching permit.":" matching permits.")+
        (trade==="clean"?" Cleaning filter selects new builds, additions and alterations.":trade==="sign"?" Signage filter selects customer-facing commercial uses undergoing new work or alterations.":"");
      el("rows").innerHTML=shown.map(r=>{
        const cost=Number(String(r.estprojectcost||"").replace(/[$,]/g,""));
        const hasCost=String(r.estprojectcost??"").trim()!=="" && Number.isFinite(cost) && cost>=0;
        return `<article style="border-top:1px solid #c9ceca;padding:.8rem 0"><strong>${esc(r.permitclass || "Commercial project")}</strong> · ${esc(r.communityname || "Community unlisted")}
          <p>${esc(r.workclass || "Work type unlisted")} · ${esc(r.statuscurrent || "Status unlisted")} · Issued ${esc(r.issueddate)}${hasCost?" · Project estimate "+esc(cad.format(cost)):""}</p>
          <a href="${esc(sourceRecord(r.permitnum))}" target="_blank" rel="noopener">${esc(r.permitnum)} · City record</a></article>`;
      }).join("") || "<p>Try another trade, community or date window.</p>";
      el("export").disabled=!shown.length;
    }
    function setRows(records, kind) {
      const unique = new Map();
      for(const row of records) if(eligible(row)) unique.set(row.permitnum,{...row,issueddate:dateOnly(row.issueddate)});
      rows=[...unique.values()].sort((a,b)=>b.issueddate.localeCompare(a.issueddate)||a.permitnum.localeCompare(b.permitnum));
      mode=kind;
      anchor=kind==="live"?today():rows[0]?.issueddate||today();
      render();
    }
    function invalidate() {
      request++;
      if(controller) controller.abort();
      el("live").disabled=false;
    }
    async function live() {
      invalidate(); const version=request; controller=new AbortController();
      const localController=controller, timer=setTimeout(()=>localController.abort(),12000);
      el("live").disabled=true; el("message").textContent="Requesting issued commercial permits from Open Calgary…";
      const end=today(), start=shift(end,1-Number(el("days").value));
      try {
        const u=new URL(api);
        u.search=new URLSearchParams({$select:fields.join(","),$where:"permitclassgroup='Commercial' AND permitclassmapped='Non-Residential' AND issueddate >= '"+start+"T00:00:00' AND issueddate < '"+shift(end,1)+"T00:00:00'",$order:"issueddate DESC, permitnum ASC",$limit:String(cap)});
        const response=await fetch(u,{signal:localController.signal,credentials:"omit"});
        if(!response.ok) throw Error("City feed returned HTTP "+response.status+".");
        const data=await response.json();
        if(!Array.isArray(data)) throw Error("Unexpected City feed response.");
        if(version!==request)return;
        checked=new Date().toLocaleString("en-CA",{timeZone:"America/Edmonton",timeZoneName:"short"});
        liveDays=el("days").value; capped=data.length===cap; setRows(data,"live"); el("message").textContent="";
      } catch(err) {
        if(version===request) {
          if(mode==="live") el("days").value=liveDays;
          render();
          el("message").textContent="Could not load the City feed. The last displayed source remains below. Retry or import a City CSV.";
        }
      } finally {
        clearTimeout(timer); if(version===request)el("live").disabled=false;
      }
    }
    el("live").onclick=live;
    el("archive").onclick=()=>{invalidate(); capped=false; el("message").textContent=""; el("days").value="90"; el("area").value=""; el("trade").value="all"; el("status").value="all"; setRows(archive,"archive");};
    el("days").onchange=()=>{if(mode==="live" || el("live").disabled)live();else render();};
    el("trade").onchange=el("status").onchange=render; el("area").oninput=render;
    el("file").onchange=async()=>{
      const file=el("file").files[0]; if(!file)return;
      invalidate(); const version=request;
      try{
        if(file.size>10*1024*1024)throw Error("Filter the City data first and choose a file under 10 MB.");
        const data=readCsv(await file.text()); if(version!==request)return;
        capped=false; importLabel=file.name; setRows(data,"import"); el("message").textContent=rows.length?"":"No eligible issued commercial records in this file.";
      }catch(err){if(version===request)el("message").textContent=err.message;}
      finally{el("file").value="";}
    };
    el("export").onclick=()=>{
      const lines=[["Source","Window end","Permit","Issued","Status","Use","Work","Community","Project estimate CAD","City record"],...shown.map(r=>[mode==="archive"?"Historical examples":mode==="live"?"City API":"Imported CSV",anchor,r.permitnum,r.issueddate,r.statuscurrent,r.permitclass,r.workclass,r.communityname,r.estprojectcost,sourceRecord(r.permitnum)])];
      ui.download("calgary-commercial-permits-"+mode+"-"+anchor+".csv",lines.map(row=>row.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
    };
    el("days").value="90"; setRows(archive,"archive");
  };
})();

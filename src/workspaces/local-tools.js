(() => {
  "use strict";
  const cad = new Intl.NumberFormat("en-CA", {style:"currency", currency:"CAD"});
  const sample = [
    {site:"Example Plaza",crew:"Night shift",start:"2026-11-22T04:25",end:"2026-11-22T05:10",work:"Plowed the west parking lot and cleared the accessible entrance.",material:"18 kg ice melt at the entrance",type:"Per visit",fee:"145",photo:""},
    {site:"Example Plaza",crew:"Morning shift",start:"2026-11-22T10:10",end:"2026-11-22T10:30",work:"Return visit to clear the loading bay.",material:"Sand applied at bay 2",type:"Approved extra",fee:"45",photo:""},
    {site:"Example Court",crew:"Night shift",start:"2026-11-22T05:25",end:"2026-11-22T05:55",work:"Shovelled sidewalks and checked ramps.",material:"",type:"Included in contract",fee:"",photo:""}
  ];
  const ns = window.studioTools;
  ns["snow-visit"] = (root, ui) => {
    const draft = ui.load("packet", {});
    let rows = Array.isArray(draft?.rows) ? draft.rows.filter(x => x && typeof x.site === "string") : [];
    let example = draft?.example === true;
    let editing = -1;
    let picture = "";
    let photoVersion = 0;
    root.innerHTML = `<div class="actions print-hide"><button type="button" data-example>Load sample event</button><button type="button" data-new>New packet</button></div>
      <div class="work-grid snow-grid"><form class="work-card work-form print-hide"><h2>Service visit</h2>
        <label>Property<input required name="site" maxlength="100" placeholder="Site name or reference"></label>
        <label>Crew or operator<input required name="crew" maxlength="80"></label>
        <div class="work-grid"><label>Arrival (site time)<input required type="datetime-local" name="start"></label><label>Departure<input required type="datetime-local" name="end"></label></div>
        <label>Work completed<textarea required name="work" maxlength="900" placeholder="Zones cleared and any exceptions"></textarea></label>
        <label>Material and quantity<input name="material" maxlength="160" placeholder="Optional"></label>
        <div class="work-grid"><label>Billing basis<select name="type"><option>Per visit</option><option>Included in contract</option><option>Approved extra</option></select></label>
        <label>Agreed fee (CAD, before tax)<input name="fee" type="number" step="0.01" min="0" max="1000000" placeholder="Blank if unknown"></label></div>
        <label>Completion photo (optional)<input name="attachment" type="file" accept="image/jpeg,image/png,image/webp"></label>
        <div class="actions"><span data-photo class="muted"></span><button type="button" data-remove-photo hidden>Remove photo</button></div>
        <div class="actions"><button class="primary" type="submit">Add visit</button><button type="button" data-cancel hidden>Cancel edit</button></div></form>
        <section class="work-card output"><div class="print-hide"><label>Show property<select data-filter></select></label></div>
        <div data-packet aria-live="polite"></div><div class="actions print-hide"><button type="button" data-print>Print packet / PDF</button><button type="button" data-csv>Export visits as CSV</button></div></section></div>
        <p class="muted print-hide" data-status role="status"></p>`;
    const $ = selector => root.querySelector(selector);
    const form = $("form"), fields = form.elements, filter = $("[data-filter]"), status = $("[data-status]");
    function persist() {
      status.textContent = ui.save("packet",{rows,example}) ? "Packet saved in this browser." : "Device storage is full or unavailable. Export or print your work before leaving.";
    }
    function clearEditor() {
      editing = -1; picture = ""; photoVersion++;
      form.reset(); fields.end.setCustomValidity(""); fields.attachment.setCustomValidity("");
      $("button[type=submit]").disabled = false; fields.fee.disabled = false;
      $("button[type=submit]").textContent = "Add visit"; $("[data-cancel]").hidden = true;
      $("[data-photo]").textContent = ""; $("[data-remove-photo]").hidden = true;
    }
    function showPhotoStatus() {
      $("[data-photo]").textContent = picture ? "Photo attached." : "";
      $("[data-remove-photo]").hidden = !picture;
    }
    function selectedRows() {
      return rows.map((row, index) => ({...row, index})).filter(row => !filter.value || row.site === filter.value)
        .sort((a,b) => a.site.localeCompare(b.site) || a.start.localeCompare(b.start));
    }
    function render() {
      const selected = filter.value;
      const properties = [...new Set(rows.map(row => row.site))].sort();
      filter.innerHTML = '<option value="">All properties</option>' + properties.map(site => '<option>' + ui.esc(site) + '</option>').join("");
      filter.value = properties.includes(selected) ? selected : "";
      const matches = selectedRows(); const groups = new Map();
      for (const row of matches) { if (!groups.has(row.site)) groups.set(row.site,[]); groups.get(row.site).push(row); }
      const charged = matches.filter(row => row.type !== "Included in contract");
      const cents = charged.reduce((sum,row) => sum + Math.round(Number(row.fee || 0) * 100),0);
      const missing = charged.filter(row => row.fee === "").length;
      const body = Array.from(groups, ([site, visits]) => '<section class="snow-site"><h3>' + ui.esc(site) + '</h3>' + visits.map(row => {
        const fee = row.type === "Included in contract" ? "Covered by contract" : row.fee === "" ? "Fee needs review" : cad.format(Number(row.fee));
        return `<article class="snow-row"><strong>${ui.esc(row.start.replace("T"," "))} → ${ui.esc(row.end.replace("T"," "))}</strong>
          <p>${ui.esc(row.crew)} · ${ui.esc(row.type)} · ${fee}</p><p>${ui.esc(row.work)}</p>
          ${row.material ? "<p>Materials: " + ui.esc(row.material) + "</p>" : ""}
          ${/^data:image\/jpeg;base64,/.test(row.photo) ? '<img class="visit-photo" src="' + ui.esc(row.photo) + '" alt="Completion photo">' : '<p class="muted">No photo attached.</p>'}
          <div class="actions print-hide"><button type="button" data-edit="${row.index}">Edit visit</button><button type="button" data-delete="${row.index}">Remove</button></div></article>`;
      }).join("") + '</section>').join("");
      $("[data-packet]").innerHTML = '<h2>' + (example ? "Example service packet" : "Service packet") + '</h2>' +
        (matches.length ? `<p>${matches.length} visit(s) · Known additional charges <strong>${cad.format(cents / 100)}</strong> before tax.</p>${missing ? '<p>' + missing + ' chargeable visit(s) still need a fee.</p>' : ''}${body}` : '<p>Add a visit or open the sample to see a billing attachment.</p>');
      $("[data-print]").disabled = $("[data-csv]").disabled = !matches.length;
    }
    fields.type.onchange = () => {fields.fee.disabled = fields.type.value === "Included in contract";};
    form.addEventListener("input",() => fields.end.setCustomValidity(""));
    form.onsubmit = e => {
      e.preventDefault();
      if (fields.end.value < fields.start.value) {fields.end.setCustomValidity("Departure must follow arrival."); fields.end.reportValidity(); return;}
      for (const key of ["site","crew","work"]) if (!fields[key].value.trim()) {fields[key].value="";fields[key].reportValidity();return;}
      const row = {};
      for (const key of ["site","crew","start","end","work","material","type","fee"]) row[key] = fields[key].value.trim();
      if (fields.fee.disabled) row.fee = "";
      row.photo = picture;
      if (editing === -1) rows.push(row); else rows[editing] = row;
      if (filter.value && filter.value !== row.site) filter.value = "";
      clearEditor(); persist(); render();
    };
    fields.attachment.onchange = async () => {
      const version = ++photoVersion;
      const file = fields.attachment.files[0]; if (!file) return;
      $("button[type=submit]").disabled=true;
      let url;
      try {
        if(!["image/jpeg","image/png","image/webp"].includes(file.type)) throw Error();
        url = URL.createObjectURL(file);
        const img = new Image(); img.src = url; await img.decode();
        if(version !== photoVersion) return;
        const scale = Math.min(1, 800 / Math.max(img.width,img.height));
        const canvas = document.createElement("canvas"); canvas.width = Math.max(1,Math.round(img.width*scale)); canvas.height = Math.max(1,Math.round(img.height*scale));
        const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        picture=canvas.toDataURL("image/jpeg",0.7);showPhotoStatus();
      } catch {if(version===photoVersion){fields.attachment.value="";$("[data-photo]").textContent="Could not open this image. Choose a JPEG, PNG or WebP.";}}
      finally { if(url) URL.revokeObjectURL(url); if(version===photoVersion)$("button[type=submit]").disabled=false; }
    };
    $("[data-remove-photo]").onclick=()=>{photoVersion++;picture="";fields.attachment.value="";$("button[type=submit]").disabled=false;showPhotoStatus();};
    $("[data-cancel]").onclick=clearEditor;
    $("[data-example]").onclick=()=>{if(rows.length && !confirm("Replace this packet with the example event?"))return;rows=sample.map(row=>({...row}));example=true;clearEditor();filter.value="";persist();render();};
    $("[data-new]").onclick=()=>{if(rows.length && !confirm("Start a new packet and clear these saved visits?"))return;rows=[];example=false;clearEditor();persist();render();};
    filter.onchange=render;
    $("[data-packet]").onclick=e=>{
      const edit=e.target.closest("[data-edit]"), del=e.target.closest("[data-delete]");
      if(del && confirm("Remove this visit from the packet?")){rows.splice(Number(del.dataset.delete),1);clearEditor();persist();render();}
      if(edit){clearEditor();editing=Number(edit.dataset.edit);const row=rows[editing];
        for(const key of ["site","crew","start","end","work","material","type","fee"])fields[key].value=row[key];
        picture=row.photo;showPhotoStatus();fields.type.onchange();$("button[type=submit]").textContent="Save visit";$("[data-cancel]").hidden=false;fields.site.focus();}
    };
    $("[data-print]").onclick=ui.print;
    $("[data-csv]").onclick=()=>{
      const exportRows=[["Property","Operator","Arrival","Departure","Work","Material","Billing basis","Fee CAD before tax","Photo attached","Packet"],...selectedRows().map(r=>[r.site,r.crew,r.start,r.end,r.work,r.material,r.type,r.fee,r.photo?"Yes":"No",example?"Example":"Actual"])];
      const cell=value=>{let s=String(value);if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
      ui.download("snow-service-visits.csv","\uFEFF"+exportRows.map(r=>r.map(cell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
    };
    render();
  };
})();

(() => {
  "use strict";
  const money = new Intl.NumberFormat("en-CA", {style:"currency",currency:"CAD"});
  const cad = cents => money.format(cents / 100);
  const menuFields = [
    ["name","Menu item"],["price","Selling price / unit (CAD)"],["ingredients","Ingredients / unit (CAD)"],["packaging","Packaging / unit (CAD)"],
    ["forecast","Forecast units"],["actual","Actual units"]
  ];
  const eventFields = [["name","Market / event"],["hours","Total paid staff-hours"],["wage","Hourly labour cost (CAD)"],["other","Other event costs (CAD)"],["paid","Actual organizer payout (CAD)"]];
  const optionFields = [["name","Option name"],["stall","Stall fee (CAD)"],["rate","Sales commission (%)"]];
  const emptyItem = () => ({name:"",price:"",ingredients:"",packaging:"",forecast:"",actual:""});
  const blank = () => ({name:"",hours:"",wage:"",other:"",paid:"",active:"0",items:[emptyItem()],options:[
    {name:"Flat fee",stall:"",rate:"0",withheld:"no"}, {name:"Commission",stall:"0",rate:"",withheld:"yes"}
  ]});
  const example = {
    name:"Calgary Saturday pop-up · fictional example",hours:"14",wage:"20",other:"52",paid:"1015",active:"1",
    items:[{name:"Dumpling bowl",price:"12",ingredients:"3.10",packaging:"0.65",forecast:"90",actual:"76"},
      {name:"Pear iced tea",price:"5",ingredients:"0.90",packaging:"0.35",forecast:"60",actual:"58"}],
    options:[{name:"Flat stall",stall:"160",rate:"0",withheld:"no"},{name:"Commission booth",stall:"35",rate:"12",withheld:"yes"}]
  };
  function normalize(input) {
    const state = blank();
    if (!input || typeof input !== "object") return state;
    const pick = (dst,src) => {
      if (src && typeof src === "object") for (const k of Object.keys(dst)) {
        if (typeof dst[k] === "string" && typeof src[k] === "string") dst[k] = src[k];
      }
      return dst;
    };
    pick(state,input);
    if (Array.isArray(input.items)) state.items = input.items.map(x => pick(emptyItem(),x));
    state.options = state.options.map((x,i) => pick(x,input.options?.[i]));
    if (!["1","0"].includes(state.active)) state.active = "0";
    return state;
  }
  function num(value, scale=100, max=9999999, signed=false) {
    const s = String(value ?? "").trim();
    if (signed && s.startsWith("-")) {
      const abs = num(s.slice(1), scale, max);
      return abs === null ? null : -abs;
    }
    if (!(scale===1 ? /^\d+$/ : /^\d+(?:\.\d{1,2})?$/).test(s) || Number(s)>max) return null;
    return Math.round(Number(s)*scale);
  }
  function fee(sales, rate) {
    return Math.floor(sales/10000)*rate + Math.round((sales%10000)*rate/10000);
  }
  function gcd(a,b) { while (b) [a,b] = [b,a%b]; return a; }
  function menuTotals(items, period) {
    if (!items.length) return null;
    const result = {units:0,sales:0,ingredients:0,packaging:0,quantities:[]};
    for (const row of items) {
      const n=num(row[period],1,999999);
      if (n===null) return null;
      result.quantities.push(n);
      if (n===0) continue;
      const p=num(row.price,100,99999), ingredient=num(row.ingredients,100,99999), pack=num(row.packaging,100,99999);
      if (!row.name.trim() || p===null) return null;
      result.units+=n; result.sales+=p*n;
      result.ingredients = ingredient===null || result.ingredients===null ? null : result.ingredients+ingredient*n;
      result.packaging = pack===null || result.packaging===null ? null : result.packaging+pack*n;
    }
    return Object.values(result).filter(v=>typeof v==="number").every(Number.isSafeInteger) ? result : null;
  }
  function breakEven(forecast, fixed, rate) {
    if (fixed===0) return "0 units to cover fixed costs.";
    if (!forecast?.units) return "Enter a nonzero forecast mix.";
    if (forecast.ingredients===null || forecast.packaging===null) return "Complete the per-item costs.";
    const divisor=forecast.quantities.reduce(gcd,0);
    const sales=forecast.sales/divisor, costs=(forecast.ingredients+forecast.packaging)/divisor;
    const contribution=(sales-costs)-sales*(rate/10000);
    if (contribution<=0) return "No break-even at this mix and price.";
    const units=forecast.units/divisor;
    let batches=Math.max(0,Math.ceil((fixed-0.5)/contribution));
    if (!Number.isSafeInteger(batches*sales) || !Number.isSafeInteger(batches*units)) return "Required volume exceeds calculation range.";
    const covers=count => count*(sales-costs)-fee(sales*count,rate)>=fixed;
    while (batches && covers(batches-1)) batches--;
    while (!covers(batches)) batches++;
    return (batches*units).toLocaleString("en-CA")+" units ("+batches.toLocaleString("en-CA")+" × "+units+"-unit mix)";
  }
  function analyze(state) {
    const forecast=menuTotals(state.items,"forecast"), actual=menuTotals(state.items,"actual");
    const hours=num(state.hours,100,99999), wage=num(state.wage,100,99999), other=num(state.other);
    const labor=hours===null || (hours>0 && wage===null) ? null : Math.round(hours*(wage || 0)/100);
    const overhead=labor===null || other===null ? null : labor+other;
    const options=state.options.map((opt,index) => {
      const name=opt.name.trim() || "Option "+(index+1), rate=num(opt.rate,100,100), stall=num(opt.stall);
      const complete=rate!==null && stall!==null;
      function outcome(period) {
        if (!period || !complete) return null;
        const commission=fee(period.sales,rate);
        const settlement=period.sales-commission-(opt.withheld==="yes" ? stall : 0);
        const profit=[overhead,period.ingredients,period.packaging].includes(null) ? null : period.sales-period.ingredients-period.packaging-commission-stall-overhead;
        return {commission,settlement,profit,fees:commission+stall};
      }
      return {name,rate,stall,forecast:outcome(forecast),actual:outcome(actual),
        breakEven: complete && overhead!==null ? breakEven(forecast,overhead+stall,rate) : "Complete the fees and event costs."};
    });
    const selected=options[Number(state.active)], paid=num(state.paid,100,9999999,true);
    const expected=selected.actual?.settlement ?? null, difference=paid===null || expected===null ? null : paid-expected;
    return {forecast,actual,labor,other,options,selected,paid,expected,difference};
  }
  function notes(result) {
    const [a,b]=result.options;
    if (!a.forecast || !b.forecast) return "Complete forecast units, prices and both fee options to compare.";
    const diff=a.forecast.fees-b.forecast.fees;
    return diff===0 ? "The two fee options cost the same at forecast sales." :
      (diff>0?b.name:a.name)+" costs "+cad(Math.abs(diff))+" less at forecast sales.";
  }
  function asMoney(value) { return value===null || value===undefined ? "Pending" : cad(value); }
  function reports(result,state) {
    const periods=[result.forecast,result.actual];
    const summaryRows=[
      ["Units sold", ...periods.map(p=>p ? p.units : "Pending")],
      ["Gross sales",...periods.map(p=>asMoney(p?.sales))],
      ["Ingredient costs",...periods.map(p=>asMoney(p?.ingredients))],["Packaging costs",...periods.map(p=>asMoney(p?.packaging))],
      ["Event labour (shared estimate)",asMoney(result.labor),asMoney(result.labor)],["Other event costs (shared estimate)",asMoney(result.other),asMoney(result.other)]
    ];
    const optionRows=result.options.map(o=>[o.name,asMoney(o.forecast?.fees),asMoney(o.forecast?.profit),o.breakEven,asMoney(o.actual?.fees),asMoney(o.actual?.profit)]);
    const payoutRows=[["Modeled organizer",result.selected.name],["Expected from actual sales",asMoney(result.expected)],["Reported payout",asMoney(result.paid)],["Received less expected",asMoney(result.difference)]];
    const menuRows=state.items.map(r => [r.name,...["price","ingredients","packaging"].map(k=>asMoney(num(r[k],100,99999))),...["forecast","actual"].map(k=>num(r[k],1,999999)??"Pending")]);
    return [
      {title:"Menu assumptions",headers:["Item","Price","Ingredients / unit","Packaging / unit","Forecast qty","Actual qty"],rows:menuRows},
      {title:"Event totals",headers:["Line","Forecast","Actual units at entered costs"],rows:summaryRows},
      {title:"Fee comparison",headers:["Option","Forecast fees","Forecast profit","Break-even volume","Actual fees","Profit on actual sales"],rows:optionRows},
      {title:"Payout check",headers:["Line","Result"],rows:payoutRows}
    ];
  }
  function writeCsv(rows) {
    return "\ufeff"+rows.map(row=>row.map(cell=>{
      let s=String(cell??"");
      if (/^\s*[=+@-]/.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    }).join(",")).join("\r\n");
  }
  window.studioTools ||= {};
  window.studioTools["market-margin"] = function(root,ui) {
    const esc=ui.esc, key="event-v1";
    let state=normalize(ui.load(key,null)), message="";
    function field(parent,index,descriptor,value) {
      const [key,title]=descriptor;
      const props='data-parent="'+parent+'" data-row="'+index+'" data-key="'+key+'"';
      const isText=key==="name";
      const mode=["forecast","actual"].includes(key) ? "numeric" : "decimal";
      return '<label>'+esc(title)+'<input type="text" '+props+' '+(isText?'maxlength="120"':'inputmode="'+mode+'"')+' value="'+esc(value)+'"></label>';
    }
    function optionsMarkup() {
      return state.options.map((opt,i)=>'<fieldset class="work-card"><legend>Fee option '+(i+1)+'</legend><div class="market-fields">'+
        optionFields.map(d=>field("options",i,d,opt[d[0]])).join("")+'<label>Stall fee collection<select data-parent="options" data-row="'+i+'" data-key="withheld"><option value="no"'+(opt.withheld==="no"?" selected":"")+'>Paid separately</option><option value="yes"'+(opt.withheld==="yes"?" selected":"")+'>Deducted from payout</option></select></label></div></fieldset>').join("");
    }
    function drawResults() {
      const result=analyze(state), details=reports(result,state);
      const table=s=>'<section class="market-block"><h3>'+esc(s.title)+'</h3><div class="market-scroll" role="region" tabindex="0" aria-label="'+esc(s.title)+'"><table><thead><tr>'+
        s.headers.map(v=>'<th scope="col">'+esc(v)+'</th>').join("")+'</tr></thead><tbody>'+
        s.rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div></section>';
      root.querySelector(".market-report").innerHTML='<h2>'+esc(state.name.trim()||"Event margin report")+'</h2><p>'+esc(notes(result))+'</p>'+
        [details[2],details[1],details[3]].map(table).join("")+
        '<p class="muted">Profit uses the ingredient, packaging, labour and other costs entered above. Break-even repeats the forecast item mix in whole units. Payout assumes the organizer collected all recorded sales and withheld the stated commission. Amounts exclude tax and tips.</p>'+
        '<div class="market-print-only">'+table(details[0])+'</div>';
      const selector=root.querySelector('[data-key="active"]');
      state.options.forEach((o,i)=>{selector.options[i].textContent=o.name.trim()||"Option "+(i+1);});
    }
    function draw() {
      root.innerHTML='<style>.market-app fieldset{min-width:0;margin:.75rem 0;border:1px solid #bcc9c1;padding:.9rem}.market-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.65rem}.market-fields label{display:grid;gap:.2rem;align-content:start}.market-fields input,.market-fields select{width:100%;min-width:0}.market-app .actions{margin:.75rem 0}.market-block{margin:1rem 0}.market-block h3{margin-bottom:.35rem}.market-scroll{max-width:100%;overflow:auto}.market-app table{width:100%;border-collapse:collapse}.market-app th,.market-app td{padding:.45rem .5rem;text-align:left;border-bottom:1px solid #c3cec5}.market-report{min-width:0}.market-print-only{display:none}@media print{.market-app .print-hide{display:none!important}.market-print-only{display:block}.market-scroll{overflow:visible}.market-app table{table-layout:fixed;font-size:8pt}.market-app th,.market-app td{overflow-wrap:anywhere;padding:2pt}}</style>'+
        '<div class="market-app work-form"><div class="print-hide"><p>Estimate the event profit under two stall agreements, then check the organizer’s payout against your actual sales. Enter CAD before tax and tips. A blank amount stays pending; enter 0 for a known zero.</p>'+
        '<div class="actions"><button type="button" data-do="example">Try a Calgary example</button><button type="button" data-do="save">Save on this device</button><button type="button" data-do="new">New event</button></div><p class="muted" role="status" data-status>'+esc(message)+'</p>'+
        '<fieldset class="work-card"><legend>Event costs and settlement</legend><div class="market-fields">'+eventFields.map(d=>field("event",0,d,state[d[0]])).join("")+
        '<label>Organizer agreement used<select data-parent="event" data-key="active"><option value="0"'+(state.active==="0"?" selected":"")+'>Option 1</option><option value="1"'+(state.active==="1"?" selected":"")+'>Option 2</option></select></label></div></fieldset>'+
        '<section><h2>Menu and quantities</h2>'+state.items.map((row,i)=>'<fieldset class="work-card"><legend>Menu item '+(i+1)+'</legend><div class="market-fields">'+
        menuFields.map(d=>field("items",i,d,row[d[0]])).join("")+'</div><div class="actions"><button type="button" data-do="remove" data-row="'+i+'">Remove item</button></div></fieldset>').join("")+
        '<button type="button" data-do="add">Add menu item</button></section><section><h2>Compare two fee options</h2><p class="muted">Use a zero commission for a flat-only option or a zero stall fee for a commission-only option. A hybrid can include both.</p>'+optionsMarkup()+'</section></div>'+
        '<section class="market-report output"></section><div class="actions print-hide"><button class="primary" type="button" data-do="export">Download event CSV</button><button type="button" data-do="print">Print report</button></div></div>';
      drawResults();
    }
    function edit(event) {
      const field=event.target, key=field.dataset.key;
      if (!key) return;
      if (field.dataset.parent==="event") state[key]=field.value;
      else state[field.dataset.parent][Number(field.dataset.row)][key]=field.value;
      message="";root.querySelector("[data-status]").textContent="";
      drawResults();
    }
    root.addEventListener("input",edit);
    root.addEventListener("change",edit);
    root.addEventListener("click",event=>{
      const button=event.target.closest("button[data-do]");
      if (!button || !root.contains(button)) return;
      const action=button.dataset.do;
      if (action==="print") {ui.print();return;}
      if (action==="export") {
        const r=analyze(state), detail=reports(r,state);
        const rows=[[state.name||"Event margin report"],["CAD before tax and tips. Commission on gross sales."],[notes(r)],[],
          ["Staff-hours","Wage per hour","Other costs"],[state.hours,state.wage,state.other],[],
          ["Fee option","Stall fee","Commission %","Stall fee withheld?"],
          ...state.options.map(o=>[o.name,o.stall,o.rate,o.withheld])];
        for(const report of detail) rows.push([], [report.title],report.headers,...report.rows);
        ui.download("market-event-margin.csv",writeCsv(rows),"text/csv;charset=utf-8");return;
      }
      if (action==="save") {
        message=ui.save(key,state) ? "Event saved on this device." : "The event could not be saved on this device. Download a CSV to keep a copy.";
        root.querySelector("[data-status]").textContent=message;return;
      }
      if (action==="example" || action==="new") {
        if (JSON.stringify(state)!==JSON.stringify(blank()) && !window.confirm("Replace the current event? A saved draft is kept until you save again.")) return;
        state=action==="example" ? normalize(example) : blank();
        message=action==="example"?"Loaded a fictional Calgary pop-up.":"Blank event ready.";
      } else if (action==="remove") {
        state.items.splice(Number(button.dataset.row),1);message="";
      } else if (action==="add") {state.items.push(emptyItem());message="";}
      draw();
      if (action==="add") root.querySelector('[data-parent="items"][data-row="'+(state.items.length-1)+'"][data-key="name"]').focus();
      if (action==="remove") root.querySelector('[data-do="add"]').focus();
    });
    draw();
  };
})();

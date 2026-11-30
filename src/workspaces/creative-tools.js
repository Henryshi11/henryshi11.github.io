(() => {
  "use strict";
  const tools = window.studioTools ||= {};

  function mount(root, className) {
    const app = document.createElement("section");
    app.className = "creative-work " + className;
    root.replaceChildren(app);
    const style = document.createElement("style");
    style.textContent = `
      .creative-work .work-card + .work-card,.creative-work .actions,.creative-work fieldset {margin-top:1rem}
      .creative-work fieldset {border:1px solid #bac6bf;padding:1rem;border-radius:.35rem}
      .creative-work label {display:grid;gap:.3rem;margin:.65rem 0}
      .creative-work input:not([type=radio]),.creative-work textarea,.creative-work select {box-sizing:border-box;width:100%;font:inherit;padding:.55rem .65rem}
      .creative-work textarea {resize:vertical}
      .creative-work .option {display:flex;align-items:baseline;gap:.5rem;cursor:pointer}
      .creative-work .option input {flex:none;width:auto}
      .creative-work .actions {display:flex;gap:.6rem;align-items:center;flex-wrap:wrap}
      .creative-work .reading {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6}
      .creative-work .notice:not(:empty) {margin-top:.65rem;font-weight:600}
      .creative-work h3,.creative-work h4 {margin:.25rem 0 .5rem}
      .creative-work .word-count {display:block;font-size:.83em}
      .creative-work .over {color:#923516}
      .creative-work [hidden] {display:none!important}
      @media print {.creative-work .print-hide {display:none!important} .creative-work .work-card {break-inside:avoid}}
    `;
    root.prepend(style);
    return app;
  }

  function readDraft(ui, key, fallback) {
    try { return ui.load(key, fallback) ?? fallback; } catch { return fallback; }
  }
  function storeDraft(ui, key, value) {
    try { ui.save(key, value); } catch { /* Current-session editing still works. */ }
  }
  function notice(app, message) {
    const el = app.querySelector("[data-notice]");
    if (el) el.textContent = message;
  }
  async function copy(app, ui, text, label) {
    try {
      if (await ui.copy(text) === false) throw Error();
      notice(app, label + " copied.");
    } catch {
      notice(app, "Select and copy the text below.");
      const field = document.createElement("textarea");
      field.setAttribute("aria-label", label);
      field.readOnly = true;
      field.value = text;
      app.querySelector("[data-notice]").after(field);
      field.select();
    }
  }
  const status = '<p class="notice" role="status" data-notice></p>';
  const button = (action, caption, primary = false) => '<button type="button" data-action="' + action + '"' + (primary ? ' class="primary"' : '') + '>' + caption + '</button>';
  const clone = value => JSON.parse(JSON.stringify(value));

  const sampleQuiz = {
    title: "How do you explore a new city?",
    outcomes: ["The neighbourhood regular", "The trail finder"],
    questions: [
      {text:"Your Saturday starts at…", a:"A café with a small breakfast crowd", b:"A trailhead just outside the city"},
      {text:"A friend gives you a free hour. You choose…", a:"A shop where the owner has stories", b:"A ridge with a view of the skyline"},
      {text:"What goes into your camera roll?", a:"A dish you want to cook again", b:"A turn in the path you nearly missed"}
    ]
  };
  function validQuiz(q) {
    const validText = (s, max) => typeof s === "string" && s.trim().length > 0 && s.length <= max;
    return q && validText(q.title, 100) && Array.isArray(q.outcomes) && q.outcomes.length === 2 &&
      q.outcomes.every(s => validText(s, 80)) && Array.isArray(q.questions) && q.questions.length >= 1 && q.questions.length <= 8 &&
      q.questions.every(row => row && ["text","a","b"].every(k => validText(row[k], 150)));
  }
  function encodeQuiz(q) {
    const bytes = new TextEncoder().encode(JSON.stringify(q));
    return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
  }
  function decodeQuiz(encoded) {
    if (!encoded || encoded.length > 26000 || !/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
    try {
      const raw = atob(encoded.replace(/-/g,"+").replace(/_/g,"/"));
      const parsed = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0))));
      return validQuiz(parsed) ? parsed : null;
    } catch { return null; }
  }
  tools["quiz-engine"] = (root, ui) => {
    const app = mount(root, "quiz-work");
    const key = "creative-quiz-v1";
    const params = new URL(location.href).searchParams;
    const shared = decodeQuiz(params.get("quiz"));
    const saved = readDraft(ui, key, null);
    let quiz = clone(shared || (validQuiz(saved) ? saved : sampleQuiz));
    let draft, scores, resultText = "";
    let answers = [];
    const esc = ui.esc;
    function play() {
      const index = answers.length;
      if (index === quiz.questions.length) {
        scores = [answers.filter(x => x === 0).length, answers.filter(x => x === 1).length];
        const result = scores[0] === scores[1] ? quiz.outcomes.join(" + ") : quiz.outcomes[Number(scores[1] > scores[0])];
        resultText = quiz.title + "\nMy result: " + result + "\n" + quiz.outcomes.map((o,i) => o + ": " + scores[i] + "/" + answers.length).join(" · ");
        app.innerHTML = '<div class="output work-card"><p>Your result</p><h3>' + esc(result) + '</h3><p>' +
          esc(quiz.outcomes.map((o,i) => o + " · " + scores[i] + " points").join(" / ")) + '</p>' +
          (scores[0] === scores[1] ? '<p>Your choices split evenly between both outcomes.</p>' : '') +
          '</div><div class="actions">' + button("result","Copy my result",true) + button("share","Copy quiz link") + button("restart","Play again") + button("edit","Edit quiz") + '</div>' + status;
        return;
      }
      const q = quiz.questions[index];
      app.innerHTML = '<article class="work-card"><h3>' + esc(quiz.title) + '</h3><p class="muted">Question ' + (index+1) + ' of ' + quiz.questions.length +
        '</p><h4>' + esc(q.text) + '</h4><div class="actions">' + button("choose-a",esc(q.a),true) + button("choose-b",esc(q.b)) +
        '</div></article><div class="actions">' + (index ? button("back","Previous question") : '') + button("edit","Edit quiz") + button("share","Copy quiz link") + '</div>' + status;
    }
    function editor() {
      const field = (label, name, value, max) => '<label>' + label + '<input required maxlength="' + max + '" name="' + name + '" value="' + esc(value) + '"></label>';
      app.innerHTML = '<form class="work-form"><h3>Quiz editor</h3>' + field("Quiz title","title",draft.title,100) +
        '<div class="work-grid">' + field("Outcome A","outcome0",draft.outcomes[0],80) + field("Outcome B","outcome1",draft.outcomes[1],80) + '</div>' +
        '<p class="muted">Each answer awards one point to its matching outcome. A tie displays both outcomes.</p>' +
        draft.questions.map((q,i) => '<fieldset><legend>Question ' + (i+1) + '</legend>' + field("Question","text"+i,q.text,150) +
          '<div class="work-grid">' + field("Answer for outcome A","a"+i,q.a,150) + field("Answer for outcome B","b"+i,q.b,150) + '</div>' +
          (draft.questions.length > 1 ? button("remove-"+i,"Remove question") : '') + '</fieldset>').join("") +
        '<div class="actions"><button type="submit" class="primary">Save &amp; play</button>' + (draft.questions.length < 8 ? button("add","Add question") : '') +
        button("cancel","Cancel edits") + '</div></form>' + status;
    }
    function readEditor() {
      const f = new FormData(app.querySelector("form"));
      const val = k => String(f.get(k) || "").trim();
      return {title:val("title"), outcomes:[val("outcome0"),val("outcome1")], questions:draft.questions.map((q,i) => ({text:val("text"+i),a:val("a"+i),b:val("b"+i)}))};
    }
    app.addEventListener("click", e => {
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (!action) return;
      if (action === "edit") { draft = clone(quiz); editor(); }
      else if (action === "cancel") play();
      else if (action === "add" || action.startsWith("remove-")) {
        draft = readEditor();
        if (action === "add") draft.questions.push({text:"",a:"",b:""});
        else draft.questions.splice(Number(action.slice(7)),1);
        editor();
      } else if (action.startsWith("choose-")) { answers.push(Number(action === "choose-b")); play(); }
      else if (action === "back") { answers.pop(); play(); }
      else if (action === "restart") { answers = []; play(); }
      else if (action === "result") copy(app,ui,resultText,"Result");
      else if (action === "share") {
        const url = new URL(location.href);
        url.searchParams.set("quiz",encodeQuiz(quiz));
        copy(app,ui,url.href,"Playable quiz link");
      }
    });
    app.addEventListener("submit", e => {
      e.preventDefault();
      const next = readEditor();
      if (!validQuiz(next)) { notice(app,"Fill in each question, both answers and both outcomes."); return; }
      quiz = next;
      storeDraft(ui,key,quiz);
      answers = [];
      play();
    });
    play();
    if (params.has("quiz") && !shared) notice(app,"That shared quiz could not be opened. A local quiz is ready to play.");
  };

  const cards = [
    {id:"retail",name:"Retail photo brief",task:"Brief a designer on one shelf photo.",example:"Headline, two layout notes, image alt text.",inputs:{product:"Pear and ginger tea",fact:"Available as loose leaf",placement:"A square post for a local shop"},
      template:"Brief a designer on {product} for {placement}. The verified product fact is: {fact}. Keep package proportions, visible labels and shelf context intact. Write a short headline from that fact, two layout directions and one alt-text description. Mark any unverified claim as a question."},
    {id:"quote",name:"Supplier follow-up",task:"Ask a vendor for missing quote terms.",example:"A short email asking for the minimum order and delivery charge.",inputs:{supplier:"A produce wholesaler",item:"12 cases of pears",missing:"Freight to Calgary and quote expiry"},
      template:"Draft a purchase inquiry for {supplier} about {item}. Ask specifically for {missing}. Give the supplier a compact list they can answer in one reply. Do not invent agreed prices or confirm an order."},
    {id:"handover",name:"Shift handover",task:"Turn field notes into a brief for the next shift.",example:"A list of actions, each with the supplied owner and deadline.",inputs:{site:"Example Market",notes:"Iced samples ran out by 3 pm. Sam will bring a second pitcher tomorrow.",reader:"The next shift lead"},
      template:"Prepare a handover for {reader} at {site} from these notes: {notes}. Separate observed facts, open questions and next actions. Include an owner or due date only when the notes supply one. Keep it short enough to read before the shift."},
    {id:"landing",name:"Homepage copy",task:"Give a web designer the copy for a service page.",example:"A headline, a short paragraph and a specific inquiry button.",inputs:{service:"Kitchen cabinet repair",audience:"Calgary homeowners",action:"Request an estimate"},
      template:"Write a homepage opening for a business offering {service} to {audience}. Use plain English. Provide one headline, two sentences explaining what the customer gets and a button labelled {action}. Do not invent reviews, guarantees or credentials."},
    {id:"comic",name:"Four-panel timing",task:"Check whether a short comic's reveal reads visually.",example:"One action and one reader inference for each panel.",inputs:{opening:"A child leaves a flashlight beside the bed.",reveal:"The creature under the bed is afraid of the dark.",tone:"Warm, with a quiet final beat"},
      template:"Storyboard four vertical comic panels. Open with: {opening}. End with: {reveal}. Tone: {tone}. For each panel give one visible action, a camera distance and what readers can now infer. Reserve the revealing detail for the last panel. Keep dialogue under twelve words per panel."}
  ];
  tools["prompt-catalog"] = (root, ui) => {
    const app = mount(root,"prompt-work");
    const key = "creative-prompt-cards-v1";
    const saved = readDraft(ui,key,{});
    const drafts = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    const esc = ui.esc;
    let card = cards[0], result = "";
    function fill() {
      const form = app.querySelector("form"), template = form.elements.template.value;
      result = template.replace(/\{([a-z]+)\}/g,(token,name) => Object.hasOwn(card.inputs,name) ? form.elements[name].value.trim() || token : token);
      app.querySelector("[data-result]").textContent = result;
    }
    function render() {
      const draft = drafts[card.id] || {};
      const keys = Object.keys(card.inputs);
      app.innerHTML = '<label>Prompt card<select data-card>' + cards.map(c => '<option value="' + c.id + '"' + (c===card?' selected':'') + '>' + esc(c.name) + '</option>').join("") +
        '</select></label><article class="work-card"><h3>' + esc(card.name) + '</h3><p>' + esc(card.task) + '</p><p class="muted">Expected output: ' + esc(card.example) +
        '</p><form class="work-form"><div class="work-grid">' + keys.map(k => '<label>' + esc(k[0].toUpperCase()+k.slice(1)) + '<textarea rows="2" name="' + k + '" maxlength="2500">' +
          esc(typeof draft[k] === "string" ? draft[k] : card.inputs[k]) + '</textarea></label>').join("") +
        '</div><details><summary>Edit prompt wording</summary><label>Template<textarea name="template" rows="6" maxlength="9000">' +
        esc(typeof draft.template === "string" ? draft.template : card.template) + '</textarea></label><p class="muted">Input tokens: ' + keys.map(k => "{"+k+"}").join(", ") +
        '</p></details></form></article><section class="output work-card"><h3>Prepared prompt</h3><p class="reading" data-result></p></section><div class="actions">' +
        button("copy","Copy prepared prompt",true) + button("download","Download text") + '</div>' + status;
      fill();
    }
    app.addEventListener("change", e => {
      if (e.target.hasAttribute("data-card")) { card = cards.find(c => c.id === e.target.value); render(); }
    });
    app.addEventListener("input", e => {
      if (!e.target.closest("form")) return;
      drafts[card.id] = Object.fromEntries(new FormData(app.querySelector("form")));
      storeDraft(ui,key,drafts);
      fill();
      notice(app,"");
    });
    app.addEventListener("submit",e => e.preventDefault());
    app.addEventListener("click",e => {
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (action==="copy") copy(app,ui,result,"Prompt");
      if (action==="download") ui.download(card.id+"-prompt.txt",result,"text/plain;charset=utf-8");
    });
    render();
  };

  const rand = (min,max) => min + Math.floor(Math.random()*(max-min+1));
  function mathProblem(fault) {
    const a=rand(2,8), b=rand(1,8), c=rand(1,9), x=rand(2,8);
    const actual=2*a*x+b;
    const lines=[
      "The derivative of "+a+"x² is "+(fault===0?a:2*a)+"x.",
      "The derivative of "+b+"x + "+c+" is "+(fault===1?b+c:b)+".",
      "At x = "+x+", the slope is "+(fault===0?a*x+b:fault===1?actual+c:2*a+b)+"."
    ];
    return {a,b,c,x,fault,actual,lines};
  }
  tools["study-practice"] = (root,ui) => {
    const app=mount(root,"study-work");
    let completed=0, attempt=0, solved=false, problem=mathProblem(rand(0,2));
    function render() {
      const p=problem;
      app.innerHTML='<article class="work-card"><h3>Find the first incorrect step</h3><p>Differentiate f(x) = '+p.a+'x² + '+p.b+'x + '+p.c+' and find the slope at x = '+p.x+
        '.</p><form class="work-form"><fieldset><legend>Which line first goes wrong?</legend>'+p.lines.map((line,i)=>'<label class="option"><input type="radio" name="step" value="'+i+'" required><span>Line '+(i+1)+'. '+line+'</span></label>').join("")+
        '</fieldset><label>What is the corrected slope at x = '+p.x+'?<input type="number" step="any" name="slope" required></label><div class="actions"><button class="primary" type="submit">Check my work</button>'+
        button("hint","Show a hint")+'</div></form></article><div class="output work-card"><h3>Notebook</h3><p data-progress></p><p data-hint></p>'+status+
        '<button type="button" data-action="next" hidden>Try a new problem</button></div>';
      app.querySelector("[data-progress]").textContent = completed+" completed this session";
    }
    app.addEventListener("submit",e=>{
      e.preventDefault();
      if(solved) return;
      const f=e.target;
      const rightStep=Number(f.elements.step.value)===problem.fault;
      const rightSlope=f.elements.slope.valueAsNumber===problem.actual;
      attempt++;
      if(rightStep && rightSlope){
        solved=true; completed++;
        notice(app,"Correct. f′(x) = "+(2*problem.a)+"x + "+problem.b+", so f′("+problem.x+") = "+problem.actual+".");
        app.querySelector("[data-progress]").textContent=completed+" completed this session";
        f.querySelector("button[type=submit]").disabled=true;
        app.querySelector("[data-action=next]").hidden=false;
      } else {
        notice(app,rightStep?"You found the right line. Recalculate the slope at the given x.":rightSlope?"The slope is correct. Trace each line from the beginning to find the earliest error.":"Look again at the power rule and the value substituted for x. You can revise both answers.");
        if(attempt>=2) app.querySelector("[data-hint]").textContent="The derivative of a quadratic ax² + bx + c is 2ax + b.";
      }
    });
    app.addEventListener("click",e=>{
      const action=e.target.closest("[data-action]")?.dataset.action;
      if(action==="hint")app.querySelector("[data-hint]").textContent=[
        "Power rule: the exponent on x² becomes a factor of 2, and the power drops to 1.",
        "The derivative of a constant is zero. Check the derivative of the linear and constant terms separately.",
        "A formula for the derivative still depends on x. Substitute the given x before adding the constant term."
      ][problem.fault];
      if(action==="next" && solved){problem=mathProblem((problem.fault+1)%3);attempt=0;solved=false;render();}
    });
    render();
  };

  const angles=["Wide shot","Medium shot","Close-up","Detail shot","Over the shoulder","Low angle","Overhead"];
  const beats=["Opening image","Set-up","Turn","Reveal"];
  const sampleBoard={title:"Closing Time",pages:[
    {action:"A café owner flips the sign to CLOSED. One cup sits by itself on the counter.",angle:"Wide shot",line:"",limit:12},
    {action:"She pours fresh coffee into the cup, then lowers the lights.",angle:"Detail shot",line:"",limit:12},
    {action:"A tired night cleaner pauses at the dark window. The owner taps the glass.",angle:"Over the shoulder",line:"Forgot something?",limit:12},
    {action:"Outside, the owner and cleaner sit on upturned crates with matching cups.",angle:"Wide shot",line:"Your break starts now.",limit:12}
  ]};
  const emptyBoard=()=>({title:"",pages:beats.map(()=>({action:"",angle:"Medium shot",line:"",limit:12}))});
  function validBoard(b) {
    return b && typeof b.title==="string" && Array.isArray(b.pages) && b.pages.length===4 &&
      b.pages.every(p=>p && typeof p.action==="string" && typeof p.line==="string" && angles.includes(p.angle) &&
        Number.isInteger(p.limit) && p.limit>=0 && p.limit<=80);
  }
  function wordCount(line) {
    return (line.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length;
  }
  tools["comic-storyboards"] = (root,ui) => {
    const app=mount(root,"comic-work"),esc=ui.esc;
    const key="creative-storyboard-v1", saved=readDraft(ui,key,null);
    let board=validBoard(saved)?clone(saved):emptyBoard();
    function panelCard(p,i) {
      const words=wordCount(p.line);
      return '<section class="work-card"><h4>Page '+(i+1)+' · '+beats[i]+'</h4><p><strong>'+esc(p.angle)+'</strong></p><p class="reading">'+
        esc(p.action || "Action pending")+'</p><p class="reading">'+esc(p.line ? '“'+p.line+'”' : "Silent panel")+
        '</p><small'+(words>p.limit?' class="over"':'')+'>'+words+' / '+p.limit+' dialogue words</small></section>';
    }
    function preview() {
      const output=app.querySelector("[data-preview]");
      output.innerHTML='<h3>'+esc(board.title || "Untitled storyboard")+'</h3><div class="work-grid">'+board.pages.map(panelCard).join("")+'</div>';
      board.pages.forEach((p,i)=>{
        const count=app.querySelector('[data-count="'+i+'"]');
        if(count){const n=wordCount(p.line);count.textContent=n+' of '+p.limit+' words'+(n>p.limit?' · over budget':'');count.classList.toggle("over",n>p.limit);}
      });
    }
    function render() {
      const blank=!board.title && board.pages.every(p=>!p.action && !p.line);
      app.innerHTML='<div class="print-hide"><div class="actions">'+
        (blank?button("example","Try an example"):button("blank","New blank storyboard"))+
        '</div><form class="work-form"><label>Story title<input name="title" maxlength="120" value="'+esc(board.title)+'" placeholder="Working title"></label>'+
        board.pages.map((p,i)=>'<fieldset data-page="'+i+'"><legend>Page '+(i+1)+' · '+beats[i]+'</legend><label>Visible action<textarea name="action" rows="2" maxlength="1400" placeholder="What changes in the image?">'+
          esc(p.action)+'</textarea></label><div class="work-grid"><label>Camera<select name="angle">'+angles.map(a=>'<option'+(a===p.angle?' selected':'')+'>'+a+'</option>').join("")+
          '</select></label><label>Dialogue budget (words)<input type="number" name="limit" min="0" max="80" step="1" value="'+p.limit+'"></label></div>'+
          '<label>Dialogue<textarea name="line" rows="2" maxlength="800" placeholder="Leave blank for a silent panel">'+esc(p.line)+'</textarea></label><small class="word-count" data-count="'+i+'"></small></fieldset>').join("")+
        '</form></div><article class="output" data-preview></article><div class="actions print-hide">'+button("export","Export storyboard",true)+
        button("copy","Copy script")+button("print","Print / PDF")+'</div>'+status;
      preview();
    }
    function script() {
      const pages=board.pages.map((p,i)=>["PAGE "+(i+1)+" — "+beats[i],p.angle,"Action: "+(p.action||"(pending)"),
        "Dialogue: "+(p.line||"(silent)"),"Words: "+wordCount(p.line)+"/"+p.limit].join("\n"));
      return [board.title || "Untitled storyboard",...pages].join("\n\n");
    }
    app.addEventListener("input",e=>{
      const field=e.target, section=field.closest("[data-page]");
      if(field.name==="title")board.title=field.value;
      else if(section){
        const p=board.pages[Number(section.dataset.page)];
        if(field.name==="limit"){if(!Number.isInteger(field.valueAsNumber)||!field.validity.valid)return;p.limit=field.valueAsNumber;}
        else if(["angle","line","action"].includes(field.name))p[field.name]=field.value;
      }else return;
      storeDraft(ui,key,board);
      preview();
    });
    app.addEventListener("submit",e=>e.preventDefault());
    app.addEventListener("click",e=>{
      const action=e.target.closest("[data-action]")?.dataset.action;
      if(action==="example" || action==="blank"){
        if(action==="blank" && !window.confirm("Clear this storyboard and start a new one on this device?"))return;
        board=action==="example"?clone(sampleBoard):emptyBoard();
        storeDraft(ui,key,board);render();
      }else if(action==="export")ui.download((board.title.trim().replace(/[^\p{L}\p{N}]+/gu,"-").slice(0,60)||"four-page")+"-storyboard.txt",script(),"text/plain;charset=utf-8");
      else if(action==="copy")copy(app,ui,script(),"Storyboard");
      else if(action==="print")ui.print();
    });
    render();
  };
})();

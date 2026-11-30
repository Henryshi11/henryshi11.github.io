(() => {
  "use strict";
  const registry = window.studioTools || (window.studioTools = {});
  const W = 540, H = 960;
  const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const valueText = value => new Intl.NumberFormat("en", {maximumFractionDigits: 2, notation: Math.abs(value) >= 1000000 ? "compact" : "standard"}).format(value);
  const sampleSeries = "date,value\n2024-01-02,86\n2024-02-01,95\n2024-03-04,107\n2024-04-02,100\n2024-05-01,121\n2024-06-03,148\n2024-07-02,139\n2024-08-01,102\n2024-09-03,83\n2024-10-01,110\n2024-11-04,134\n2024-12-02,153";
  const materials = {
    glass: {label:"Sea glass", hue:"#9cded6", shadow:"#397d75", back:"#112d30", frequency:780, tail:.48},
    wood: {label:"Beech wood", hue:"#f1c18a", shadow:"#a36540", back:"#332825", frequency:235, tail:.17},
    felt: {label:"Soft felt", hue:"#e0b6d6", shadow:"#8e6b89", back:"#342c3c", frequency:130, tail:.12}
  };

  function styles(root) {
    const style = document.createElement("style");
    style.textContent = `
      .media-layout{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(210px,.8fr);gap:1.4rem;align-items:start}
      .media-layout label,.companion label{display:grid;gap:.28rem;margin-bottom:.85rem;font-weight:600}
      .media-layout input,.media-layout select,.media-layout textarea,.companion input,.companion textarea{font:inherit;max-width:100%;width:100%;box-sizing:border-box;padding:.56rem .65rem}
      .media-layout textarea{font: .88rem/1.5 ui-monospace,monospace}
      .media-stage{margin:0;background:#101c27;border-radius:.55rem;overflow:hidden}
      .media-stage canvas{display:block;width:100%;height:auto;max-height:560px;object-fit:contain}
      .media-layout [data-stats]{font-size:.93rem}.media-layout [data-time]{font:600 .85rem monospace}
      .media-layout [data-save]{display:inline-block;margin-top:.65rem}.media-layout [hidden],.companion [hidden]{display:none}
      .media-layout .toggle{display:flex;gap:.6rem;align-items:center}.media-layout .toggle input{width:auto}
      .companion{max-width:52rem}.companion [data-log]{max-height:26rem;overflow:auto;display:grid;gap:.6rem;padding:.75rem 0}
      .companion .line{border-left:3px solid #38625c;padding:.6rem .85rem;background:#edf2ee;white-space:pre-wrap;overflow-wrap:anywhere;color:#23372e}
      .companion .user-line{border-color:#998957;background:#f5f0e5;color:#352d22}
      .companion .line strong{display:block;font-size:.83rem}.companion details{border-top:1px solid #abb9ab;padding:.85rem 0}
      .companion [data-status],.media-layout [data-status]{min-height:1.5em}
      @media(max-width:700px){.media-layout{grid-template-columns:1fr}.media-stage canvas{max-height:440px}}
    `;
    root.prepend(style);
  }

  function parseSeries(text) {
    const lines = text.trim().split(/\r?\n/);
    const rows = [];
    for (let index = 0; index < lines.length; index++) {
      const line = lines[index].trim();
      if (!line || (!rows.length && /^date[,\t]/i.test(line))) continue;
      const cells = line.split(/[,\t]/).map(item => item.trim());
      const date = Date.parse(cells[0] + "T00:00:00Z");
      const v = Number(cells[1]);
      if (cells.length !== 2 || !/^\d{4}-\d\d-\d\d$/.test(cells[0]) || !Number.isFinite(date) ||
        new Date(date).toISOString().slice(0,10) !== cells[0] || !cells[1] || !Number.isFinite(v) || Math.abs(v)>1e15) {
        throw Error("Check row " + (index + 1) + ". Use YYYY-MM-DD and a finite numeric value, separated by a comma or tab.");
      }
      rows.push({day:cells[0], date, v});
    }
    if (rows.length < 3 || rows.length > 1000) throw Error("Use between 3 and 1,000 dated values.");
    rows.sort((a,b) => a.date-b.date);
    if (rows.some((row,i) => i>0 && row.date===rows[i-1].date)) throw Error("Each date needs a single value. Combine duplicate dates.");
    return rows;
  }

  function planSequence(rows, duration) {
    const changes = rows.slice(1).map((r,i) => ({index:i+1, delta:r.v-rows[i].v}));
    const rising = changes.reduce((a,b) => a.delta>=b.delta ? a : b);
    const falling = changes.reduce((a,b) => a.delta<=b.delta ? a : b);
    const events = new Map();
    if (rising.delta>0) events.set(rising.index,{label:"Largest rise",delta:rising.delta});
    if (falling.delta<0) events.set(falling.index,{label:"Largest drop",delta:falling.delta});
    const min = Math.min(...rows.map(r=>r.v)), max = Math.max(...rows.map(r=>r.v));
    const range=max-min || Math.max(Math.abs(min)*.12,1);
    const low=min-range*.1, high=max+range*.1;
    const start=rows[0].date, days=rows.at(-1).date-start;
    const travel=duration-1.8-events.size*.95;
    const beats=[];
    let time=.7;
    for (let i=1;i<rows.length;i++) {
      const next=time+travel*(.65*(rows[i].date-rows[i-1].date)/days+.35/(rows.length-1));
      beats.push({begin:time,end:next,index:i-1,move:true});
      time=next;
      if (events.has(i)) {
        beats.push({begin:time,end:time+.95,index:i,move:false,event:events.get(i)});
        time+=.95;
      }
    }
    return {rows,events,beats,low,high,start,days,duration};
  }

  function write(ctx, text, x,y,size,color,align="left",maxWidth=460) {
    ctx.fillStyle=color; ctx.textAlign=align; ctx.font="600 "+size+"px system-ui, sans-serif";
    ctx.fillText(text,x,y,maxWidth);
  }
  function renderData(ctx, model, time) {
    const {rows,beats,low,high,start,days,duration}=model.plan;
    const beat=beats.find(b=>time<b.end);
    let i=0,portion=0;
    if (!beat) i=rows.length-1;
    else if (time>=beat.begin) {i=beat.index; portion=beat.move ? clamp((time-beat.begin)/(beat.end-beat.begin)) : 0;}
    const a=rows[i], b=rows[Math.min(i+1,rows.length-1)];
    const current=a.v+(b.v-a.v)*portion;
    const date=a.date+(b.date-a.date)*portion;
    const event=beat && beat.event;
    const accent=event && event.delta<0 ? "#ff856f" : "#83e3bb";
    const x=d=>71+426*(d-start)/days, y=v=>655-305*(v-low)/(high-low);
    const gradient=ctx.createLinearGradient(0,0,W,H);
    gradient.addColorStop(0,"#172b3c"); gradient.addColorStop(1,"#0b121f");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
    ctx.fillStyle=accent;ctx.fillRect(35,61,46,4);
    write(ctx,model.title,35,115,31,"#f8f5e9");
    write(ctx,new Date(date).toISOString().slice(0,10),35,175,23,"#adbdcc");
    write(ctx,valueText(current),33,273,83,accent);
    for(let tick=0;tick<=4;tick++){
      const val=low+(high-low)*tick/4, yy=y(val);
      ctx.strokeStyle="#34434e";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(71,yy);ctx.lineTo(497,yy);ctx.stroke();
      write(ctx,valueText(val),64,yy+4,13,"#aebbc2","right",57);
    }
    ctx.save(); ctx.beginPath();ctx.moveTo(x(rows[0].date),y(rows[0].v));
    for(let j=1;j<=i;j++)ctx.lineTo(x(rows[j].date),y(rows[j].v));
    ctx.lineTo(x(date),y(current));ctx.lineWidth=5;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.strokeStyle=accent;ctx.shadowColor=accent;ctx.shadowBlur=9;ctx.stroke();ctx.restore();
    ctx.fillStyle=accent;ctx.beginPath();ctx.arc(x(date),y(current),7,0,Math.PI*2);ctx.fill();
    if(event){
      const pulse=clamp((time-beat.begin)/.95);
      ctx.strokeStyle=accent;ctx.globalAlpha=1-pulse;ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(x(date),y(current),8+pulse*43,0,2*Math.PI);ctx.stroke();ctx.globalAlpha=1;
    }
    write(ctx,rows[0].day,71,690,16,"#aebbc2");write(ctx,rows.at(-1).day,497,690,16,"#aebbc2","right");
    const finish = time>=duration-1.1;
    write(ctx,event ? event.label : finish ? "End of series" : time<.7 ? "Opening value" : "Series in motion",35,771,32,"#fff5df");
    if(event)write(ctx,(event.delta>0?"+":"")+valueText(event.delta)+" since previous observation",35,823,22,accent);
    else if(finish)write(ctx,"Start "+valueText(rows[0].v)+"   /   End "+valueText(rows.at(-1).v),35,823,22,accent);
    write(ctx,model.source,35,905,17,"#aebbc2");
    ctx.fillStyle="#33424e";ctx.fillRect(35,930,470,3);ctx.fillStyle=accent;ctx.fillRect(35,930,470*clamp(time/duration),3);
  }

  function bead(ctx,x,y,r,color) {
    const ball=ctx.createRadialGradient(x-r*.33,y-r*.4,r*.08,x,y,r);
    ball.addColorStop(0,"#fff8de");ball.addColorStop(.42,color);ball.addColorStop(1,"#33454d");
    ctx.fillStyle=ball;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  function renderAsmr(ctx,model,time) {
    const m=materials[model.material], total=time*model.bpm/60;
    const step=Math.floor(total), phase=total-step;
    const positions=[106,220,322,433,322,220];
    const base=578;
    ctx.fillStyle=m.back;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(257,378,10,257,420,410);
    glow.addColorStop(0,m.shadow);glow.addColorStop(1,m.back);ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    // Frosted rings, woodgrain, and woven wool remain visibly different in a silent export.
    ctx.save();ctx.globalAlpha=.25;ctx.strokeStyle=m.hue;ctx.lineWidth=2;
    for(let k=0;k<18;k++){
      ctx.beginPath();
      if(model.material==="glass")ctx.arc(310,195,64+k*21,0,Math.PI*2);
      else if(model.material==="wood"){ctx.moveTo(0,100+k*21);ctx.bezierCurveTo(150,20+k*26,390,230+k*14,W,100+k*21);}
      else {ctx.moveTo(k*65-450,80);ctx.lineTo(k*65+130,760);ctx.moveTo(k*65-450,760);ctx.lineTo(k*65+130,80);}
      ctx.stroke();
    }ctx.restore();
    for(const [j,pos] of [106,220,322,433].entries()){
      const hit=(positions[step%6]===pos)?Math.pow(1-phase,6):0;
      ctx.fillStyle="rgba(0,0,0,.18)";ctx.beginPath();ctx.ellipse(pos,base+84,58,11,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=m.shadow;ctx.fillRect(pos-43,base+hit*6,86,62+j*2);
      ctx.fillStyle=m.hue;ctx.beginPath();ctx.ellipse(pos,base+hit*6,43,15,0,0,Math.PI*2);ctx.fill();
      if(hit>.02){ctx.globalAlpha=hit*.7;ctx.strokeStyle="#fffbe8";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(pos,base,44+36*(1-hit),14+16*(1-hit),0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;}
    }
    const from=positions[step%6],to=positions[(step+1)%6];
    bead(ctx,from+(to-from)*phase,base-28-4*phase*(1-phase)*155,27,m.hue);
    write(ctx,m.label,36,107,47,"#fff8e9");
    write(ctx,model.bpm+" BPM  /  "+model.beats+" beats",36,874,22,"#f1ecda");
  }

  function soundBus() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if(!Audio)return null;
    const audio=new Audio();
    const gain=audio.createGain();gain.gain.value=.26;gain.connect(audio.destination);
    const destination=audio.createMediaStreamDestination();gain.connect(destination);
    function tone(frequency,tail,type,slide=1,delay=0,level=.6) {
      const now=audio.currentTime+delay;
      const oscillator=audio.createOscillator(), envelope=audio.createGain();
      oscillator.type=type;oscillator.frequency.setValueAtTime(frequency,now);
      oscillator.frequency.exponentialRampToValueAtTime(frequency*slide,now+tail);
      envelope.gain.setValueAtTime(.0001,now);envelope.gain.exponentialRampToValueAtTime(level,now+.008);envelope.gain.exponentialRampToValueAtTime(.0001,now+tail);
      oscillator.connect(envelope);envelope.connect(gain);oscillator.start(now);oscillator.stop(now+tail+.02);
    }
    return {audio,destination,tone};
  }
  function cue(bus, model, key) {
    if(!bus || key<0)return;
    if(model.plan) {
      const beat=model.plan.beats[key];
      if(!beat || !beat.event)return;
      const down=beat.event.delta<0;
      bus.tone(down?185:365,.32,down?"triangle":"sine",down?.48:1.6);
      bus.tone(down?76:560,.2,"sine",1,.08,.34);
    }else{
      const m=materials[model.material], note=[1,1.12,1.25,1.5,1.25,1.12][key%6];
      bus.tone(m.frequency*note,m.tail,model.material==="wood"?"triangle":"sine",model.material==="glass"?1:.65);
      if(model.material==="glass")bus.tone(m.frequency*note*2.68,.22,"sine",1,0,.18);
    }
  }

  function mediaTool(root,mode) {
    const isData=mode==="data";
    const fields=isData ? `<label>Film title<input data-title maxlength="48" value="The turning points"></label>
      <label>Source credit<input data-source maxlength="70" value="Illustrative sample data"></label>
      <label>Date, value · CSV or tab-separated<textarea data-series rows="8" spellcheck="false"></textarea></label>
      <label>Cut length<select data-length><option value="12">12 seconds</option><option value="20" selected>20 seconds</option><option value="30">30 seconds</option></select></label>`
      : `<label>Surface<select data-material><option value="glass">Sea glass</option><option value="wood">Beech wood</option><option value="felt">Soft felt</option></select></label>
      <label>Tempo<select data-bpm><option>60</option><option selected>84</option><option>108</option><option>132</option></select></label>
      <label>Loop length<select data-beats><option value="6">6 beats</option><option value="12" selected>12 beats</option><option value="24">24 beats</option></select></label>`;
    root.innerHTML=`<div class="media-layout"><div class="work-form"><div data-fields>${fields}</div>
      <label class="toggle"><input data-sound type="checkbox" checked> Include synthesized sound</label>
      <div class="actions"><button type="button" class="primary" data-play>${isData?"Play cut":"Play loop"}</button><button type="button" data-stop disabled>Stop</button>
      <button type="button" data-export>Record video</button></div><p data-time></p><p data-status role="status"></p><a data-save hidden>Download recording</a>
      <p class="muted" data-stats></p></div><figure class="media-stage"><canvas width="540" height="960" aria-label="${isData?"Animated time-series cut":"Material beat loop"}"></canvas></figure></div>`;
    styles(root);
    const $=key=>root.querySelector("[data-"+key+"]");
    const canvas=root.querySelector("canvas"), ctx=canvas.getContext("2d");
    if(isData)$("series").value=sampleSeries;
    let running=false,frame=0,bus=null,recorder=null,recordStream=null,downloadURL="",model,starting=false;
    const capture=typeof canvas.captureStream==="function" && typeof window.MediaRecorder==="function";
    function build(){
      if(isData){
        const rows=parseSeries($("series").value), duration=Number($("length").value);
        const plan=planSequence(rows,duration);
        $("stats").textContent=rows.length+" observations · "+Array.from(plan.events,([index,e])=>e.label+" on "+rows[index].day+" ("+(e.delta>0?"+":"")+valueText(e.delta)+")").join(" · ");
        return {title:$("title").value.trim()||"Untitled series",source:$("source").value.trim(),duration,plan};
      }
      const material=$("material").value,bpm=Number($("bpm").value),beats=Number($("beats").value);
      $("stats").textContent="A six-note path repeats across four pads. Each surface has its own texture and synthesized impact.";
      return {material,bpm,beats,duration:beats*60/bpm};
    }
    function paint(time){(isData?renderData:renderAsmr)(ctx,model,time);$("time").textContent=time.toFixed(1)+" / "+model.duration.toFixed(1)+" s";}
    function toggle(active){
      $("play").disabled=active;$("export").disabled=active||!capture;$("stop").disabled=!active;
      root.querySelectorAll("[data-fields] input,[data-fields] select,[data-fields] textarea,[data-sound]").forEach(el=>el.disabled=active);
    }
    function release(){
      if(recordStream){recordStream.getTracks().forEach(t=>t.stop());recordStream=null;}
      if(bus){bus.destination.stream.getTracks().forEach(t=>t.stop());bus.audio.close().catch(()=>{});bus=null;}
      recorder=null;toggle(false);
    }
    function stop(message){
      if(!running)return;
      running=false;cancelAnimationFrame(frame);
      if(recorder && recorder.state!=="inactive"){recorder.stop();$("stop").disabled=true;}
      else release();
      $("status").textContent=message;
    }
    async function start(record){
      if(running||starting)return;
      starting=true;toggle(true);$("stop").disabled=true;
      try{
        model=build();paint(0);
        if($("sound").checked){bus=soundBus();if(bus)await bus.audio.resume();}
        if(record){
          recordStream=canvas.captureStream(30);
          if(bus)bus.destination.stream.getAudioTracks().forEach(t=>recordStream.addTrack(t));
          const mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/mp4","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));
          recorder=mime?new MediaRecorder(recordStream,{mimeType:mime}):new MediaRecorder(recordStream);
          const chunks=[];let failed=false;
          recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
          recorder.onerror=()=>{failed=true; stop("Recording failed. You can still preview the clip.");};
          recorder.onstop=()=>{
            if(!failed&&chunks.length){
              if(downloadURL)URL.revokeObjectURL(downloadURL);
              const type=recorder.mimeType||chunks[0].type;
              downloadURL=URL.createObjectURL(new Blob(chunks,{type}));
              $("save").href=downloadURL;$("save").download=(isData?"data-impact":"material-loop")+(type.includes("mp4")?".mp4":".webm");
              $("save").hidden=false;$("status").textContent="Recording ready. Download the clip below.";
            }else $("status").textContent="No video was captured. Try the preview or another browser.";
            release();
          };
          recorder.start(250);$("save").hidden=true;
        }
        running=true;toggle(true);$("status").textContent=record?"Recording. Keep this tab visible.":$("sound").checked&&!bus?"Playing without sound on this browser.":"Playing.";
        const begin=performance.now();let previous=-1;
        function tick(now){
          if(!running)return;
          const elapsed=(now-begin)/1000;
          const loop=!isData&&!record;
          const t=loop ? elapsed%model.duration : Math.min(elapsed,model.duration);
          paint(t);
          const key=isData?model.plan.beats.findIndex(b=>t>=b.begin&&t<b.end):Math.floor(elapsed*model.bpm/60);
          if(previous!==key && (loop||elapsed<model.duration)){cue(bus,model,key);previous=key;}
          if(!loop&&elapsed>=model.duration){stop(record?"Finalizing video…":"Playback complete.");return;}
          frame=requestAnimationFrame(tick);
        }
        tick(begin);
      }catch(e){running=false;release();$("status").textContent=e.message||"Unable to start playback.";}
      finally{starting=false;}
    }
    $("play").onclick=()=>start(false);$("export").onclick=()=>start(true);$("stop").onclick=()=>stop("Stopped.");
    $("fields").addEventListener("change",()=>{if(!running&&!starting)try{model=build();paint(0);$("status").textContent="";}catch(e){$("status").textContent=e.message;}});
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop("Stopped when this tab was hidden.");});
    window.addEventListener("pagehide",()=>{stop("Stopped.");if(downloadURL)URL.revokeObjectURL(downloadURL);},{once:true});
    model=build();paint(0);toggle(false);if(!capture)$("status").textContent="Playback is available. This browser does not expose video recording.";
  }
  registry["data-impact"]=root=>mediaTool(root,"data");
  registry["asmr-maker"]=root=>mediaTool(root,"asmr");

  // Character conversation is usable with a small guided dialogue on every browser.
  // An already-installed browser model can be enabled explicitly. Only pinned notes persist.
  function guidedReply(input, notes, previous, turn) {
    const q=input.toLowerCase();
    const rotating=(choices)=>choices[turn%choices.length];
    if(/\b(remember|memory|memories|recall)\b/.test(q))return notes.length?"Here’s what you’ve pinned: "+notes.join(" · ")+". Which one should we pick up today?":"The memory page is empty. Add a note under Saved memories, then ask me what I remember.";
    const tokens=q.match(/[a-z]{4,}/g)||[];
    const match=notes.map(note=>({note,score:tokens.filter(t=>note.toLowerCase().includes(t)).length})).sort((a,b)=>b.score-a.score)[0];
    if(match && match.score)return "That connects to a note you kept: “"+match.note+".” What has changed since you wrote it?";
    if(/\b(tired|sleepy|exhausted|overwhelmed|hard day)\b/.test(q))return "Let’s lower the pace a little. Would you rather tell me what took the most energy, or find one small thing for the rest of today?";
    if(/\b(build|project|idea|make|write|design|coding|website)\b/.test(q))return rotating(["Imagine someone using it for the first time. What is the first thing you want them to be able to do?","If we made a tiny version tonight, what single detail would make it feel like yours?"]);
    if(/\b(excited|happy|love|proud|finished|finally)\b/.test(q))return "I’d like to hear that part of the story. What happened right before you knew it had gone well?";
    if(/\b(recommend|suggest|idea|activity)\b/.test(q))return "Try a five-minute field note. Pick one sound near you, write down what made it, then describe the place using only that sound. What do you hear first?";
    if(/\b(hello|hey|hi)\b/.test(q))return notes.length?"Welcome back. One note on your page says “"+notes[0]+".” Shall we start there, or somewhere new?":"Hello from the little station by the river. What has been on your mind today?";
    if(previous && /^(yes|no|maybe|the first|the second|because|i think)\b/.test(q))return "Let’s stay with “"+previous.slice(0,84)+".” Which part of that would you like to understand better?";
    return rotating(["You wrote “"+input.slice(0,95)+".” Which detail should I picture first?","If I were watching that moment with you, what would I notice?","Which part would you like to come back to tomorrow? You can pin that detail in Saved memories."]);
  }
  registry["conversation-companion"]=(root,ui)=>{
    root.innerHTML=`<div class="companion work-card"><h2>Letters from Rowan</h2><p>Rowan is a fictional station keeper who collects stories. Guided dialogue works offline. Pin the details you want Rowan to carry into another visit.</p>
      <div class="actions"><button type="button" data-ai disabled>Enable on-device AI</button><button type="button" data-new>New conversation</button></div>
      <p class="muted" data-mode>Guided dialogue.</p><div data-log role="log" aria-live="polite" aria-label="Messages"></div>
      <form class="work-form"><label>Your message<textarea data-message rows="2" maxlength="600" required></textarea></label><button class="primary" type="submit">Send message</button></form>
      <details><summary>Saved memories</summary><label>One note per line (up to eight)<textarea rows="4" data-notes maxlength="1200"></textarea></label>
      <div class="actions"><button type="button" data-save-notes>Save memories</button><button type="button" data-forget>Forget all memories</button></div></details><p data-status role="status"></p></div>`;
    styles(root);
    const $=k=>root.querySelector("[data-"+k+"]");
    const saved=ui.load("rowan-pinned-v1",[]);
    let notes=Array.isArray(saved)?saved.filter(n=>typeof n==="string").slice(0,8):[];
    let messages=[],gen=0,session=null,pending=false;
    const api=window.LanguageModel;
    const options={expectedInputs:[{type:"text",languages:["en"]}],expectedOutputs:[{type:"text",languages:["en"]}]};
    function add(role,text){
      if(messages.length>=40){messages.shift();$("log").firstElementChild?.remove();}
      messages.push({role,text});
      const line=document.createElement("div");line.className="line"+(role==="You"?" user-line":"");
      const who=document.createElement("strong");who.textContent=role;line.append(who,document.createTextNode(text));
      $("log").append(line);$("log").scrollTop=$("log").scrollHeight;
    }
    function updateControls(){
      root.querySelector("button[type=submit]").disabled=pending;
      $("message").disabled=pending;
    }
    function resetConversation(){
      ++gen;pending=false;updateControls();messages=[];$("log").replaceChildren();
      if(session){session.destroy();session=null;$("ai").disabled=false;$("mode").textContent="Guided dialogue. Local AI is available.";}
      add("Rowan",notes.length?"Welcome back. Your notebook is here with "+notes.length+" pinned "+(notes.length===1?"memory.":"memories."):"I’m Rowan. I keep the little station by the river. What would you like to talk about?");
      $("message").value="";
    }
    $("notes").value=notes.join("\n");resetConversation();
    const saveNotes=()=>{
      notes=$("notes").value.split(/\r?\n/).map(s=>s.trim().slice(0,150)).filter(Boolean).slice(0,8);
      $("notes").value=notes.join("\n");ui.save("rowan-pinned-v1",notes);
      $("status").textContent=notes.length+" pinned "+(notes.length===1?"memory.":"memories.");
    };
    $("save-notes").onclick=saveNotes;
    $("forget").onclick=()=>{$("notes").value="";saveNotes();resetConversation();$("status").textContent="Memories cleared. A fresh conversation is ready.";};
    $("new").onclick=()=>{resetConversation();$("status").textContent="New conversation started. Your pinned notes stay in the notebook.";};
    if(api?.availability)api.availability(options).then(state=>{
      if(state==="available"){$("ai").disabled=false;$("mode").textContent="Guided dialogue. An installed on-device AI model is available.";}
      else $("mode").textContent="Guided dialogue. No ready on-device model was detected.";
    }).catch(()=>{});
    $("ai").onclick=async()=>{
      const token=gen;$("ai").disabled=true;
      try{
        const local=await api.create({...options,initialPrompts:[{role:"system",content:"You are Rowan, a friendly fictional station keeper by a river. Speak conversationally in English, briefly and kindly. The user controls pinned memories. Never claim to remember anything outside the supplied conversation and notes."}]});
        if(token!==gen){local.destroy();$("ai").disabled=false;return;}
        session=local;$("mode").textContent="On-device AI enabled. Messages stay in this browser.";
      }catch{$("mode").textContent="Guided dialogue. The local model could not start.";$("ai").disabled=false;}
    };
    root.querySelector("form").onsubmit=async event=>{
      event.preventDefault();const input=$("message").value.trim();if(!input||pending)return;
      const previous=[...messages].reverse().find(m=>m.role==="You")?.text||"";
      const prior=messages.slice(-6).map(m=>m.role+": "+m.text).join("\n");
      add("You",input);$("message").value="";
      const fallback=()=>guidedReply(input,notes,previous,messages.filter(m=>m.role==="You").length-1);
      if(!session){add("Rowan",fallback());$("message").focus();return;}
      const token=gen;pending=true;updateControls();
      try{
        const reply=await session.prompt("Current pinned notes: "+JSON.stringify(notes)+"\nRecent dialogue:\n"+prior+"\nNew message: "+input);
        if(token===gen)add("Rowan",reply.trim()||fallback());
      }catch{if(token===gen){session?.destroy();session=null;$("ai").disabled=false;$("mode").textContent="Guided dialogue. The local model stopped.";add("Rowan",fallback());}}
      finally{if(token===gen){pending=false;updateControls();$("message").focus();}}
    };
    window.addEventListener("pagehide",()=>session?.destroy(),{once:true});
  };
})();

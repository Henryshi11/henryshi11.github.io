/* Standalone Canvas scenes for the studio's playable directory. */
(() => {
  "use strict";
  const tools = window.studioTools ||= {};
  const W = 900, H = 510, TAU = Math.PI * 2;
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  const noise = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function ellipse(c, x, y, rx, ry, color, angle = 0) {
    c.beginPath(); c.ellipse(x, y, Math.max(.01,rx), Math.max(.01,ry), angle, 0, TAU);
    c.fillStyle = color; c.fill();
  }
  function polygon(c, points, fill) {
    c.beginPath(); points.forEach(([x,y], i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function stroke(c, points, color, width = 2) {
    c.beginPath(); points.forEach(([x,y], i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.lineWidth = width; c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = color; c.stroke();
  }
  function sky(c, top, bottom, height = H) {
    const g = c.createLinearGradient(0,0,0,height);
    g.addColorStop(0,top); g.addColorStop(1,bottom);
    c.fillStyle = g; c.fillRect(0,0,W,H);
  }
  function type(c,text,x,y,size,color) {
    c.font = "600 " + size + "px system-ui, sans-serif";
    c.fillStyle = color; c.fillText(text,x,y);
  }

  function mount(root, config, make) {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    root.innerHTML = '<div class="work-card" style="padding:0;overflow:hidden"><canvas tabindex="0" style="display:block;width:100%;height:auto;aspect-ratio:900/510;touch-action:none" aria-label="' + config.label + '"></canvas></div><p class="muted">' + config.help + '</p><div class="actions"></div><p role="status" aria-live="polite" class="muted"></p>';
    const canvas = root.querySelector("canvas");
    const c = canvas.getContext("2d");
    if (!c) { root.querySelector('[role="status"]').textContent = "This browser could not open a 2D canvas."; return; }
    const buttons = root.querySelector(".actions"), status = root.querySelector('[role="status"]');
    let playing = !!config.starts && !reduced, audioOn = false, audio = null, frame = 0, lastTime = 0;
    function button(text, fn, main = false) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = text;
      if (main) b.className = "primary";
      b.addEventListener("click", fn); buttons.append(b); return b;
    }
    function run(value) {
      playing = value;
      playButton.textContent = playing ? "Pause" : "Start / resume";
      if (playing) schedule();
    }
    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const playButton = button(playing ? "Pause" : "Start / resume", () => run(!playing), true);
    const soundButton = button("Sound off", async () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { status.textContent = "Audio is unavailable in this browser."; return; }
      try {
        audio ||= new AC();
        if (!audioOn) await audio.resume();
        audioOn = !audioOn;
        soundButton.textContent = audioOn ? "Sound on" : "Sound off";
        soundButton.setAttribute("aria-pressed", String(audioOn));
        if (audioOn) tone(440,.07,"sine",660);
      } catch { status.textContent = "Audio could not start on this device."; }
    });
    soundButton.setAttribute("aria-pressed","false");
    function tone(hz, seconds, wave = "sine", to = hz, volume = .075) {
      if (!audioOn || !audio || audio.state !== "running") return;
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.type = wave; o.frequency.setValueAtTime(hz,t); o.frequency.exponentialRampToValueAtTime(to,t + seconds);
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(volume,t + .009);
      g.gain.exponentialRampToValueAtTime(.0001,t + seconds);
      o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + seconds + .01);
    }
    const api = { c, button, tone, run, playing: () => playing, say: t => {status.textContent=t;},
      paint: () => { scene.draw(); } };
    const scene = make(api);
    function resize() {
      const width = Math.max(1, Math.round((canvas.getBoundingClientRect().width || W) * Math.min(2,window.devicePixelRatio || 1)));
      canvas.width = width; canvas.height = Math.round(width * H/W);
      c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0); scene.draw();
    }
    function tick(now) {
      frame = 0;
      if (!root.isConnected || document.hidden || !playing) { lastTime=0; return; }
      const dt = lastTime ? Math.min(.045, (now-lastTime)/1000) : 0;
      lastTime = now;
      scene.step(dt); scene.draw();
      if (playing) schedule(); else lastTime=0;
    }
    canvas.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      canvas.focus({preventScroll:true});
      canvas.setPointerCapture(e.pointerId);
      const r=canvas.getBoundingClientRect();
      scene.pointer?.((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height,"down"); scene.draw();
    });
    canvas.addEventListener("pointermove", e => {
      if (!(e.buttons & 1)) return;
      const r=canvas.getBoundingClientRect();
      scene.pointer?.((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height,"move");
    });
    for (const event of ["pointerup","pointercancel","lostpointercapture"]) canvas.addEventListener(event, () => scene.release?.());
    canvas.addEventListener("keydown", e => {
      if (e.key === "p" || e.key === "P") { e.preventDefault(); if (!e.repeat) run(!playing); return; }
      if (scene.key?.(e.key,true,e.repeat)) { e.preventDefault(); scene.draw(); }
    });
    canvas.addEventListener("keyup", e => { if (scene.key?.(e.key,false,false)) e.preventDefault(); });
    canvas.addEventListener("blur", () => scene.release?.());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { lastTime = 0; scene.release?.(); } else if (playing) schedule();
    });
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else window.addEventListener("resize",resize);
    resize();
    if (playing) schedule();
  }

  const surfaces = [
    { name:"Strawberry jelly", top:"#ffacbf", side:"#ef6d96", trim:"#bc4477", hz:330, end:185, wave:"sine" },
    { name:"Honey wafer", top:"#ffe1a0", side:"#e8a34b", trim:"#b97636", hz:770, end:230, wave:"triangle" },
    { name:"Pistachio cream", top:"#d1f2bd", side:"#81c79d", trim:"#568f7a", hz:155, end:82, wave:"sine" }
  ];
  tools["chonky-hop"] = root => mount(root,{
    label:"Chonky Hop side-scrolling cat game", help:"Start the run, then tap the scene or press Space to jump the gaps. Watch mode handles the jumps. Turn sound on to hear each surface."
  }, api => {
    const {c}=api;
    let platforms, x, y, vy, v, last, grounded, count, time, squash, auto = false, fallen;
    function reset() {
      platforms=[{x:-250,w:560,y:355,kind:0,id:0}]; x=40; y=355; vy=0; v=176; last=0; grounded=true; count=0; squash=0; time=0; fallen=false;
      extend();
    }
    function extend() {
      while (platforms.at(-1).x<W+x+220) {
        const p=platforms.at(-1), id=p.id+1;
        platforms.push({x:p.x+p.w+56+noise(id)*30,w:140+noise(id+44)*100,y:348+noise(id+96)*32,kind:id%3,id});
      }
      if (platforms.length>2 && platforms[0].x+platforms[0].w < x-350) platforms.shift();
    }
    function hop() {
      if (fallen) reset();
      api.run(true);
      if (grounded) { vy=-357; grounded=false; squash=0; api.tone(240,.11,"sine",430,.048); }
    }
    const jump=api.button("Jump",hop);
    const watch=api.button("Watch mode off",() => {
      auto=!auto; watch.textContent=auto?"Watch mode on":"Watch mode off"; watch.setAttribute("aria-pressed",String(auto));
      if (fallen) reset(); api.run(true); jump.disabled=auto;
    });
    watch.setAttribute("aria-pressed","false");
    api.button("Restart run",()=>{reset(); api.run(true); api.say("New run.");});
    reset();
    function step(dt) {
      if (fallen) { api.run(false); return; }
      time+=dt; squash=Math.max(0,squash-dt*3.8);
      const current=platforms.find(p=>p.id===last);
      if (auto && grounded && current && current.x+current.w-x<27) hop();
      const oldY=y; x+=v*dt; extend();
      if (grounded && current && x>current.x+current.w) grounded=false;
      if (!grounded) {
        vy+=765*dt; y+=vy*dt;
        if (vy>=0) {
          const hit=platforms.find(p=>x>=p.x && x<=p.x+p.w && oldY<=p.y+1 && y>=p.y);
          if (hit) {
            y=hit.y; vy=0; grounded=true; squash=.8;
            if (hit.id!==last) {count++;last=hit.id;}
            const s=surfaces[hit.kind];api.tone(s.hz,hit.kind===1?.1:.23,s.wave,s.end);
          }
        }
      }
      if (y>H+65) {fallen=true;api.run(false);api.say("Run complete. "+count+" gaps cleared. Choose Restart run or Jump to try again.");}
    }
    function draw() {
      sky(c,"#9ab9e9","#fff0cd");
      ellipse(c,720,101,56,56,"#fff1c5");
      for(let i=0;i<13;i++){
        const cx=((i*143-x*.085)%1040+1040)%1040-70, cy=88+noise(i)*152;
        ellipse(c,cx,cy,41,12,"#faf2f0"); ellipse(c,cx+10,cy-10,22,19,"#faf2f0");
      }
      for(let i=-1;i<9;i++){const cx=i*153-(x*.19)%153;ellipse(c,cx,397,117,83+noise(i+13)*64,"#c1bbd7");}
      for(let i=-1;i<10;i++){const cx=i*130-(x*.28)%130;ellipse(c,cx,431,112,83,"#a8c6c0");}
      const scroll=x-197;
      for(const p of platforms){
        const px=p.x-scroll,s=surfaces[p.kind];
        c.fillStyle=s.side;c.beginPath();c.roundRect(px,p.y,p.w,84,20);c.fill();
        ellipse(c,px+p.w/2,p.y+6,p.w/2,12,s.top);
        for(let k=15;k<p.w-6;k+=24){
          if(p.kind===1){stroke(c,[[px+k,p.y+26],[px+k+16,p.y+47]],s.trim,2);stroke(c,[[px+k+16,p.y+26],[px+k,p.y+47]],s.trim,2);}
          else {ellipse(c,px+k,p.y+21+noise(k)*15,4,2,s.top,-.2);}
        }
      }
      const floor=platforms.find(p=>x>=p.x&&x<=p.x+p.w);
      if(floor) ellipse(c,197,floor.y+3,Math.max(7,31-(floor.y-y)*.13),5,"#514a6237");
      c.save();c.translate(197,y-2);c.scale(1+squash*.22,1-squash*.22);
      const bounce=grounded?Math.sin(time*13)*1.7:0;
      c.translate(0,bounce);
      stroke(c,[[-27,-19],[-40,-32],[-42,-46],[-37,-50]],"#cb753a",11);
      ellipse(c,0,-25,35,28,"#edaa61",-.06);
      ellipse(c,3,-16,23,16,"#ffe0ae");
      polygon(c,[[1,-45],[5,-64],[18,-51]],"#db8a4a"); polygon(c,[[19,-48],[33,-60],[34,-39]],"#db8a4a");
      ellipse(c,16,-37,23,19,"#efae69");
      ellipse(c,14,-39,2,3,"#42313b");ellipse(c,29,-39,2,3,"#42313b");
      ellipse(c,22,-33,2.3,1.8,"#955353");
      ellipse(c,-16,-4,10,5,"#d99254");ellipse(c,16,-4,10,5,"#d99254");c.restore();
      c.fillStyle="#fffaf0ed";c.beginPath();c.roundRect(18,18,235,65,12);c.fill();
      type(c,count+" gaps cleared",33,45,21,"#443751");type(c,surfaces[last%3].name,33,68,15,"#755c6c");
      if(fallen){c.fillStyle="#3a314bd9";c.fillRect(0,H/2-40,W,77);type(c,"Soft landing. Start another run.",W*.22,H/2+9,30,"#ffffff");}
    }
    return {draw,step,pointer:(x,y,kind)=>{if(kind==="down"&&!auto)hop();},key:(k,down,repeat)=>{if(k!==" "&&k!=="ArrowUp")return false;if(down&&!repeat&&!auto)hop();return true;}};
  });

  tools.snowboard = root => mount(root,{
    label:"Alpine snowboard downhill game", help:"Start downhill. Hold Left or Right, use A and D, or drag across the slope to carve. Ride over a blue ramp to jump. Clip a tree and the rider will tumble, then recover."
  }, api => {
    const {c}=api, horizon=179;
    let distance=0, pos=0, speed=16, velocity=0, left=false, right=false, drag=null, air=0, tumble=0, turns=0, lastObject=-1;
    const lane=z=>Math.sin(z*.009)*1.2+Math.sin(z*.018)*.35;
    const track=()=>lane(distance);
    function project(z,x){
      const zoom=15/(15+z);
      return [W*.5+(x-pos)*116*zoom,horizon+282*zoom,zoom];
    }
    function setDir(v){drag=clamp(pos-track()+v*.8,-2.6,2.6);api.run(true);}
    api.button("Carve left",()=>setDir(-1));api.button("Carve right",()=>setDir(1));
    api.button("Restart descent",()=>{distance=0;pos=0;speed=16;velocity=air=tumble=turns=0;left=right=false;lastObject=-1;drag=null;api.say("New descent.");api.run(true);});
    const obstacle = i => {
      const z=30+i*15;
      return {z,x:lane(z)+(i===0?0:(noise(i+12)-.5)*3.7),ramp:i%4===0};
    };
    function step(dt){
      distance+=speed*dt; speed=Math.min(30,speed+dt*.36);
      const target=drag==null ? 4*((right?1:0)-(left?1:0)) : clamp((track()+drag-pos)*5,-5,5);
      velocity+=(target-velocity)*Math.min(1,dt*7);
      if(tumble>0)tumble=Math.max(0,tumble-dt); else pos+=velocity*dt;
      pos=clamp(pos,track()-3.4,track()+3.4);
      if(air>0)air=Math.max(0,air-dt);
      const i=Math.floor((distance-30)/15);
      if(i>=0&&i>lastObject) {
        lastObject=i;
        const obj=obstacle(i);
        if(Math.abs(pos-obj.x)<(obj.ramp?.78:.40) && !air && !tumble){
          if(obj.ramp){air=.94;turns++;api.tone(240,.32,"sine",620,.055);}
          else{tumble=.82;speed=Math.max(13,speed*.69);api.tone(122,.17,"triangle",46,.08);}
        }
      }
    }
    function mountain(points,color,snow){
      polygon(c,[[-10,horizon+27],...points,[W+10,horizon+27]],color);
      points.forEach(([x,y],i)=>{
        if(i===0||i===points.length-1||y>=points[i-1][1]||y>=points[i+1][1])return;
        const [lx,ly]=points[i-1],[rx,ry]=points[i+1];
        polygon(c,[[x,y],[x+(rx-x)*.54,y+(ry-y)*.54],[x+10,y+17],[x+2,y+11],[x-8,y+27],[x-14,y+20],[x+(lx-x)*.42,y+(ly-y)*.42]],snow);
      });
    }
    function fir(x,y,s,variant) {
      const h=s*(62+variant*15);
      c.fillStyle="#475b76";c.fillRect(x-h*.045,y-h*.38,h*.09,h*.38);
      for(let k=0;k<3;k++){
        const top=y-h+k*h*.15, bottom=y-h*.50+k*h*.19,w=h*(.13+.055*k);
        polygon(c,[[x,top],[x+w,bottom],[x-w,bottom]],"#35556a");
        polygon(c,[[x,top],[x+w*.64,top+(bottom-top)*.64],[x+w*.14,top+(bottom-top)*.53],[x-w*.7,top+(bottom-top)*.68]],"#e5f0f2");
      }
    }
    function draw(){
      sky(c,"#435787","#ffd2ab",horizon+25);ellipse(c,704,75,32,32,"#fff3c9");
      mountain([[-10,134],[64,78],[113,113],[198,63],[290,122],[355,81],[442,124],[523,68],[622,119],[725,59],[834,118],[910,80]],"#9b9bb9","#f4e1d9");
      mountain([[-15,156],[109,108],[175,145],[291,65],[399,145],[489,110],[554,145],[689,92],[803,151],[924,111]],"#687d99","#f4eeed");
      c.fillStyle="#e6f2f4";c.fillRect(0,horizon,W,H-horizon);
      const lines=[];
      for(let z=200;z> -3;z-=3){
        const center=lane(distance+z);
        const p=project(z,center);
        lines.push([p[0],p[1],p[2]]);
      }
      lines.push([W*.5+(track()-pos)*145,H+5,1.8]);
      const edge=(n,line)=>line.map(([x,y,s])=>[x+n*116*s,y]);
      polygon(c,[...edge(-3.5,lines),...edge(3.5,lines).reverse()],"#f5faf7");
      stroke(c,edge(-3.5,lines),"#bdcfdf",3);stroke(c,edge(3.5,lines),"#bdcfdf",3);
      for(let i=Math.floor(distance/10)+20;i>=Math.floor(distance/10);i--){
        const z=i*10-distance;if(z<1)continue;
        const side=i%2?1:-1,p=project(z,lane(i*10)+side*(3.85+noise(i+9)*1.2));
        fir(p[0],p[1],p[2],noise(i));
        const sx=project(z,lane(i*10)+side*(.8+noise(i+71)));
        stroke(c,[[sx[0],sx[1]],[sx[0]+sx[2]*14,sx[1]-sx[2]*3]],"#c3d5da",Math.max(.5,sx[2]*1.4));
      }
      const first=Math.max(0,Math.floor((distance-30)/15));
      for(let i=first+12;i>=first;i--){
        const obj=obstacle(i), z=obj.z-distance;if(z < -2)continue;
        const [x,y,s]=project(z,obj.x);
        if(obj.ramp){
          polygon(c,[[x-61*s,y],[x-45*s,y-14*s],[x+43*s,y-14*s],[x+58*s,y]],"#80a9be");
          stroke(c,[[x-45*s,y-14*s],[x+43*s,y-14*s]],"#256482",Math.max(1,3*s));
        }else fir(x,y,s,.5);
      }
      const rx=W*.5, base=horizon+282;
      if(distance>0){
        stroke(c,[[rx+velocity*27-12,H],[rx+velocity*8-4,base+10],[rx,base]],"#9ebac5",3);
        stroke(c,[[rx+velocity*27-16,H],[rx+velocity*8-8,base+10],[rx-4,base]],"#d4e3e6",2);
      }
      const jump=air>0?Math.sin(Math.PI*air/.94)*67:0;
      ellipse(c,rx,base+3,24,5,"#647e8e44");
      c.save();c.translate(rx,base-jump); c.rotate(tumble?TAU*tumble/.82:velocity*.06);
      stroke(c,[[-23,0],[-14,3],[17,2],[25,-3]],"#363954",6);
      stroke(c,[[-9,-1],[-8,-14],[0,-20],[12,-12],[12,-1]],"#293c59",7);
      stroke(c,[[-6,-20],[1,-37],[6,-34],[5,-19]],"#d35f3e",11);
      stroke(c,[[1,-31],[-11,-25],[-22,-31]],"#b6503b",5);stroke(c,[[5,-31],[14,-26],[23,-31]],"#b6503b",5);
      ellipse(c,3,-43,7.5,8,"#263a4b");stroke(c,[[2,-43],[10,-43]],"#aee4ed",3);
      c.restore();
      c.fillStyle="#243a54db";c.beginPath();c.roundRect(18,18,218,66,12);c.fill();
      type(c,Math.floor(distance)+" m downhill",32,45,22,"#f8f4e7");
      type(c,tumble?"Recovering":air?"Airborne":turns+" ramp jumps",32,68,15,"#c8e2ed");
    }
    return {draw,step,pointer:(x,y,kind)=>{if(kind==="down")api.run(true);drag=(x/W-.5)*5.4;},release:()=>{left=right=false;drag=null;},
      key:(k,down)=>{if(!["ArrowLeft","ArrowRight","a","A","d","D"].includes(k))return false;drag=null;if(k==="ArrowLeft"||k.toLowerCase()==="a")left=down;else right=down;if(down)api.run(true);return true;}};
  });

  tools.livingpond = root => mount(root,{
    label:"LivingPond koi garden. Tap to send a ripple through the water.", starts:true,
    help:"Tap the water, or focus the pond and press Space, to make a ripple. Copper koi approach the disturbance. Dark koi turn away. Toggle rain or switch to evening light."
  }, api => {
    const {c}=api, pads=[], rocks=[];
    for(let i=0;i<53;i++){
      const cluster=i%4, anchors=[[47,100],[823,55],[822,446],[72,478]];
      const [cx,cy]=anchors[cluster];
      pads.push({x:cx+(noise(i+11)-.5)*180,y:cy+(noise(i+56)-.5)*104,r:11+noise(i+201)*21,tilt:noise(i+76)*TAU,flower:i%11===0});
    }
    for(let i=0;i<65;i++)rocks.push({x:noise(i+224)*W,y:noise(i+324)*H,r:8+noise(i+343)*23});
    let fish=[],rings=[],rain=false,night=false,time=0,spray=0,attractor=null;
    function reset(){
      time=spray=0;rings=[];attractor=null;fish=Array.from({length:11},(_,i)=>({
        x:120+noise(i+1)*640,y:85+noise(i+88)*340,a:noise(i+91)*TAU,
        bold:i%3!==0,scale:.74+noise(i+17)*.62,phase:noise(i+22)*TAU
      }));
    }
    function ripple(x,y,active){
      rings.push({x,y,life:0,active});
      if(active){attractor={x,y,age:0};api.run(true);api.tone(452,.18,"sine",152,.042);}
    }
    api.button("Make a ripple",()=>ripple(W*.5,H*.5,true));
    const rainBtn=api.button("Rain off",()=>{rain=!rain;rainBtn.textContent=rain?"Rain on":"Rain off";rainBtn.setAttribute("aria-pressed",String(rain));api.run(true);});
    rainBtn.setAttribute("aria-pressed","false");
    const light=api.button("Evening off",()=>{night=!night;light.textContent=night?"Evening on":"Evening off";light.setAttribute("aria-pressed",String(night));api.paint();});
    light.setAttribute("aria-pressed","false");
    api.button("Reset pond",()=>{reset();api.paint();api.say("Pond reset.");});
    reset();
    function step(dt){
      time+=dt; if(attractor)attractor.age+=dt;
      for(const ring of rings)ring.life+=dt;
      rings=rings.filter(r=>r.life<(r.active?3.7:1.6)).slice(-42);
      if(rain){
        spray+=dt;
        if(spray>.15){
          spray=0;const n=Math.floor(time*100);
          ripple(noise(n)*W,noise(n+101)*H,false);
          if(n%4===0)api.tone(780+noise(n)*350,.06,"sine",290,.009);
        }
      }
      for(let i=0;i<fish.length;i++){
        const f=fish[i];
        let aim=f.a+Math.sin(time*.65+f.phase)*.58, speed=17+4*f.scale;
        if(attractor&&attractor.age<4.2){
          const dx=attractor.x-f.x,dy=attractor.y-f.y,d=Math.hypot(dx,dy);
          if(d<(f.bold?380:245)){
            aim=Math.atan2(dy,dx)+(f.bold?(d<36?1.35:0):Math.PI);
            speed=f.bold?28:62;
          }
        }
        if(f.x<75||f.x>W-75||f.y<62||f.y>H-62)aim=Math.atan2(H*.5-f.y,W*.5-f.x);
        const turn=Math.atan2(Math.sin(aim-f.a),Math.cos(aim-f.a));
        f.a+=clamp(turn,-1,1)*dt*(f.bold?1.45:2.2);
        f.x=clamp(f.x+Math.cos(f.a)*speed*dt,24,W-24);
        f.y=clamp(f.y+Math.sin(f.a)*speed*dt,22,H-22);
      }
    }
    function koi(f,i){
      const wiggle=Math.sin(time*(f.bold?3.5:4.2)+f.phase)*4;
      c.save();c.translate(f.x,f.y);c.rotate(f.a);c.scale(f.scale,f.scale);
      ellipse(c,-1,6,19,4.7,"#0c383a45");
      const base=f.bold?"#f8e8c7":"#586671";
      polygon(c,[[-11,0],[-24,wiggle-6],[-22,wiggle],[-25,wiggle+7]],f.bold?"#d9a48b":"#597380");
      polygon(c,[[1,1],[-8,11],[-10,7],[-7,2]],f.bold?"#efbc98":"#80959a");
      polygon(c,[[1,-1],[-8,-10],[-10,-7],[-7,-2]],f.bold?"#efbc98":"#80959a");
      c.beginPath();c.moveTo(17,0);
      c.bezierCurveTo(16,-8,3,-8,-10,-4);c.quadraticCurveTo(-16,-2,-19,wiggle);
      c.quadraticCurveTo(-13,3,-7,4);c.bezierCurveTo(7,10,17,6,17,0);
      c.fillStyle=base;c.fill();
      ellipse(c,8,0,6.2,4.6,f.bold?"#d7784e":"#a3ac9b",-.2);
      ellipse(c,-3,i%2?1.2:-1.5,5.2,3.5,f.bold?"#c76144":"#293e4d",.38);
      ellipse(c,13.5,-3,1.1,1.1,"#243538");ellipse(c,13.5,3,1.1,1.1,"#243538");c.restore();
    }
    function leaf(p){
      const bob=Math.sin(time*.48+p.tilt)*1.15;
      c.save();c.translate(p.x,p.y+bob);c.rotate(p.tilt);c.scale(1,.83);
      ellipse(c,2,3,p.r,p.r,"#183a323f");
      c.beginPath();c.moveTo(0,0);c.arc(0,0,p.r,.23,TAU-.19);c.closePath();
      c.fillStyle=p.r>24?"#70977a":"#8aa87b";c.fill();
      for(let j=1;j<=5;j++){
        const a=j*.99;stroke(c,[[0,0],[Math.cos(a)*p.r*.78,Math.sin(a)*p.r*.78]],"#bbca916d",1);
      }
      if(p.flower){for(let j=0;j<8;j++){const a=j*TAU/8;ellipse(c,Math.cos(a)*4,Math.sin(a)*4,9,3.4,"#f4c9be",a);}
        ellipse(c,0,0,3.2,3.2,"#edc16b");}
      c.restore();
    }
    function draw(){
      sky(c,"#377f81","#91b09a");
      for(const b of rocks)ellipse(c,b.x,b.y,b.r,b.r*.49,"#b1bf9e25",-.38);
      for(let i=0;i<29;i++){
        const y=24+i*17;
        const start=noise(i)*W;
        c.beginPath();c.moveTo(start-55,y);c.bezierCurveTo(start-25,y+Math.sin(time*.6+i)*6,start+9,y-5,start+41,y);
        c.strokeStyle="#d5ecbe37";c.lineWidth=1.3;c.stroke();
      }
      fish.forEach(koi);
      for(const r of rings){
        const elapsed=r.active?3.7:1.6;
        const fade=clamp(1-r.life/elapsed,0,1);
        for(let j=0;j<(r.active?3:1);j++){
          const radius=r.life*(r.active?40:21)-j*8;
          if(radius<1)continue;
          c.beginPath();c.ellipse(r.x,r.y,radius,radius*.65,0,0,TAU);
          c.strokeStyle="rgba(230,248,218,"+fade*.69+")";c.lineWidth=r.active?1.7:1.1;c.stroke();
        }
      }
      for(const p of pads)leaf(p);
      if(night){c.fillStyle="#17284475";c.fillRect(0,0,W,H);for(let i=0;i<16;i++){
        const bright=.2+.38*(.5+.5*Math.sin(time*1.2+i));
        ellipse(c,pads[i].x+Math.sin(time+i)*13,pads[i].y-6+Math.cos(time*.7+i)*8,2,2,"rgba(255,230,145,"+bright+")");
      }}
    }
    return {draw,step,pointer:(x,y,kind)=>{if(kind==="down")ripple(x,y,true);},key:(k,down,repeat)=>{if(k!==" "&&k!=="Enter")return false;if(down&&!repeat)ripple(W*.5,H*.5,true);return true;}};
  });
})();

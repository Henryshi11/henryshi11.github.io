/* Playable versions of the two prompts, rendered entirely in the visitor's browser. */
(() => {
  "use strict";
  const studio = window.studioTools ||= {};
  const W=900, H=440, TAU=Math.PI*2;
  const bound=(value,lo,hi)=>Math.max(lo,Math.min(hi,value));
  const rand=id=>{const v=Math.sin(id*91.7+11)*12527.23;return v-Math.floor(v);};
  function oval(c,x,y,rx,ry,color,angle=0){
    c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=color;c.fill();
  }
  function line(c,points,color,width){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.stroke();
  }
  function text(c,t,x,y,size,color){c.font="600 "+size+"px system-ui,sans-serif";c.fillStyle=color;c.fillText(t,x,y);}
  function start(root,description,help,build) {
    root.innerHTML='<div class="work-card" style="padding:0;overflow:hidden"><canvas tabindex="0" style="display:block;width:100%;height:auto;aspect-ratio:900/440;touch-action:manipulation" aria-label="'+description+'"></canvas></div><p class="muted">'+help+'</p><div class="actions"></div><p class="muted" role="status"></p>';
    const canvas=root.querySelector("canvas"), actions=root.querySelector(".actions"), status=root.querySelector('[role="status"]'), c=canvas.getContext("2d");
    root.classList.add("arcade-player", description.startsWith("Chalkboard")?"slate-stage":"river-stage");
    if(!c){status.textContent="This browser could not open a canvas.";return;}
    let frame=0,last=0;
    function animate(){if(!frame&&!document.hidden)frame=requestAnimationFrame(loop);}
    function loop(now){
      frame=0;
      if(!root.isConnected||document.hidden){last=0;return;}
      const dt=last?Math.min(.05,(now-last)/1000):0;last=now;scene.update(dt);scene.draw();
      if(scene.running())animate();else last=0;
    }
    function button(caption,handler,primary=false){
      const b=document.createElement("button");b.type="button";b.textContent=caption;
      if(primary)b.className="primary";b.addEventListener("click",handler);actions.append(b);return b;
    }
    const scene=build({c,button,animate,repaint:()=>scene.draw(),say:value=>{status.textContent=value;}});
    function resize(){
      const width=Math.max(1,Math.round((canvas.getBoundingClientRect().width||W)*Math.min(2,window.devicePixelRatio||1)));
      canvas.width=width;canvas.height=Math.round(width*H/W);
      c.setTransform(width/W,0,0,canvas.height/H,0,0);scene.draw();
    }
    canvas.addEventListener("pointerdown",e=>{if(e.button!==0)return;canvas.focus({preventScroll:true});scene.tap?.();});
    canvas.addEventListener("keydown",e=>{if(scene.key?.(e.key,e.repeat))e.preventDefault();});
    document.addEventListener("visibilitychange",()=>{last=0;if(!document.hidden&&scene.running())animate();});
    if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);else window.addEventListener("resize",resize);
    resize();if(scene.running())animate();
  }

  studio["chalkboard-runner"]=root=>start(root,"Chalkboard runner. Press Space to jump the erasers.","Tap the board or press Space to jump. Clear each eraser to score a point. ",api=>{
    const {c}=api, ground=329, radius=17, runnerX=190, speed=230;
    let distance,y,vy,score,objects,nextId,mode,freeze,paused,pointsText;
    function add(){
      const prev=objects.at(-1), id=nextId++;
      const x=prev?prev.x+(id<=2?226:196+rand(id)*92):447;
      objects.push({id,x,width:53+Math.round(rand(id+151)*13),height:28+Math.round(rand(id+90)*7),scored:false});
    }
    function reset(){
      distance=0;y=ground-radius;vy=0;score=0;objects=[];nextId=0;mode="ready";freeze=0;paused=false;pointsText=0;
      while(objects.length<7)add();
    }
    function controls(){
      jump.textContent=mode==="ready"?"Start run":mode==="over"?"Retry":"Jump";
      jump.disabled=mode==="crash";
      pause.disabled=mode!=="run";pause.textContent=paused?"Resume":"Pause";
    }
    function act(){
      if(mode==="crash")return;
      if(mode==="over")reset();
      if(mode==="ready"){mode="run";api.say("Run started.");}
      if(paused)paused=false;
      if(y>=ground-radius-.1&&vy===0)vy=-460;
      controls();api.animate();api.repaint();
    }
    function toggle(){
      if(mode!=="run")return;paused=!paused;controls();if(!paused)api.animate();api.repaint();
    }
    const jump=api.button("Start run",act,true),pause=api.button("Pause",toggle);
    reset();controls();
    function advance(dt){
      if(paused)return;
      if(mode==="crash"){
        freeze-=dt;
        if(freeze<=0){mode="over";controls();api.say("Run complete. "+score+" points. Choose Retry or press Space.");}
        return;
      }
      if(mode!=="run")return;
      distance+=speed*dt;pointsText=Math.max(0,pointsText-dt);
      vy+=1250*dt;y+=vy*dt;
      if(y>ground-radius){y=ground-radius;vy=0;}
      const px=runnerX+distance;
      for(const o of objects){
        const nearestX=bound(px,o.x,o.x+o.width),nearestY=bound(y,ground-o.height,ground);
        if((px-nearestX)**2+(y-nearestY)**2<(radius-2)**2){
          mode="crash";freeze=.5;controls();break;
        }
        if(!o.scored&&px-radius>o.x+o.width){o.scored=true;score++;pointsText=.32;}
      }
      if(objects[0].x+objects[0].width<distance-30){objects.shift();add();}
    }
    const art=window.ArcadeArt;
    const backdrop=art.painting(c.canvas,"chalk-night",api.repaint);
    function draw(){
      c.fillStyle="#1c2b3b";c.fillRect(0,0,W,H);backdrop(c,W,H);
      const g=c.createLinearGradient(0,ground,0,H);g.addColorStop(0,"#172636");g.addColorStop(1,"#253247");
      c.fillStyle=g;c.fillRect(0,ground,W,H-ground);
      line(c,[[0,ground],[W,ground]],"#ead8ae",3);
      for(let j=0;j<38;j++){
        const gx=j*27-distance%27;
        line(c,[[gx,ground+4],[gx+14,ground+4]],"#8eabbb",.9);
        line(c,[[gx,ground+9],[gx-7,ground+14]],"#8496a551",.8);
      }
      for(const o of objects){
        const x=o.x-distance;
        if(x>=-100 && x<=W)art.eraser(c,x,ground-o.height,o.width,o.height);
      }
      const airborne=y<ground-radius-.5;
      oval(c,runnerX,ground+1,Math.max(6,14-(ground-radius-y)*.08),2.4,"#f5e2b35c");
      if(mode==="run")for(let i=0;i<8;i++){
        const dx=(distance*.33+13*i)%42, opacity=.58*(1-dx/42);
        oval(c,runnerX-9-dx,y+7+Math.sin(i*7+distance*.08)*4,1.4,1,"rgba(234,224,188,"+opacity+")");
      }
      art.chalkRunner(c,runnerX,y,distance/230,airborne);
      c.fillStyle="#182332c9";c.beginPath();c.roundRect(18,15,110,48,7);c.fill();
      text(c,String(score).padStart(2,"0"),29,49,pointsText>0?30:26,"#ffdfa2");text(c,"cleared",72,43,12,"#cee2df");
      const caption=mode==="ready"?"Space or tap to jump":mode==="over"?"Run complete":mode==="crash"?"Chalk down":paused?"Paused":"";
      if(caption){c.textAlign="center";text(c,caption,W/2,ground+64,19,"#e3ddc9");c.textAlign="left";}
    }
    return {draw,update:advance,running:()=>!paused&&(mode==="run"||mode==="crash"),tap:act,key:(k,repeat)=>{
      if(k===" "||k==="ArrowUp"||k==="Enter"){if(!repeat)act();return true;}
      if(k.toLowerCase()==="p"){if(!repeat)toggle();return true;}return false;
    }};
  });

  studio["pocket-aquarium"]=root=>start(root,"Pocket aquarium with two schools of fish.","Choose a school size, or pause to study the fish.",api=>{
    const {c}=api,fish=[],controls=[];
    let uid=0,time=0,paused=Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    function spawn(initial){
      const id=uid++,group=id%2,dir=group? -1:1;
      const spread=initial?0:rand(id+43)*155;
      return {id,group,dir,x:initial?rand(id+88)*W:(dir>0?-20-spread:W+20+spread),y:65+rand(id+17)*231,
        base:80+rand(id+17)*190,scale:.52+rand(id+56)*.52,phase:rand(id+90)*TAU};
    }
    function population(total,initial=false){
      while(fish.length<total)fish.push(spawn(initial));
      fish.length=total;
      controls.forEach(({n,b})=>{const active=n===total;b.setAttribute("aria-pressed",String(active));b.className=active?"primary":"";});
      if(!initial){api.say(total+" fish in two schools.");api.repaint();}
    }
    function pause(){
      paused=!paused;pauseButton.textContent=paused?"Resume":"Pause";
      if(!paused)api.animate();api.repaint();
    }
    [8,32,96].forEach(n=>controls.push({n,b:api.button(n+" fish",()=>population(n))}));
    const pauseButton=api.button(paused?"Resume":"Pause",pause);
    population(8,true);
    function update(dt){
      if(paused)return;time+=dt;
      for(const f of fish){
        const speed=(f.group?47:28)*(1+.15*Math.sin(time*.35+f.phase));
        f.x+=speed*f.dir*dt;
        if(f.dir>0&&f.x>W+32)f.x=-28;
        else if(f.dir<0&&f.x< -32)f.x=W+28;
        const wave=Math.sin(time*.44+f.x*.005+f.group)*19;
        const target=f.base+wave+Math.sin(time*.65+f.phase)*7;
        f.y+=(target-f.y)*Math.min(1,dt*1.8);
      }
    }
    const art=window.ArcadeArt;
    const backdrop=art.painting(c.canvas,"aquarium-river",api.repaint);
    function draw(){
      c.fillStyle="#23716a";c.fillRect(0,0,W,H);backdrop(c,W,H);
      c.save();c.globalCompositeOperation="screen";
      for(let i=0;i<4;i++){
        const x=95+i*55+Math.sin(time*.22+i)*8;
        const light=c.createLinearGradient(x,0,x-68,225);
        light.addColorStop(0,"#baffd411");light.addColorStop(1,"#fff9cb00");
        c.fillStyle=light;c.beginPath();c.moveTo(x,0);c.lineTo(x+18,0);c.lineTo(x-62,227);c.lineTo(x-102,230);c.fill();
      }
      c.restore();
      for(let i=0;i<30;i++) {
        const z=rand(i+95),sy=365-(rand(i+37)*360+time*(5+z*10))%365;
        const sx=rand(i+62)*W+Math.sin(time*.65+i+sy*.018)*4;
        if(i%3===0){c.beginPath();c.arc(sx,sy,1.3+z*2,0,TAU);c.lineWidth=.7;c.strokeStyle="#cdf6e779";c.stroke();oval(c,sx-.6,sy-1,.7,.45,"#ecfff8be");}
        else oval(c,sx,sy,.5+z,.5+z*.5,"#dbf4bc60");
      }
      for(const f of fish)art.swimmer(c,f,time);
      c.fillStyle="#102e2cd4";c.beginPath();c.roundRect(16,16,paused?123:83,32,15);c.fill();
      text(c,fish.length+" fish"+(paused?" · Paused":""),29,37,13,"#e4eee0");
    }
    return {draw,update,running:()=>!paused,key:(k,repeat)=>{
      if(k!==" "&&k.toLowerCase()!=="p")return false;if(!repeat)pause();return true;
    }};
  });
})();

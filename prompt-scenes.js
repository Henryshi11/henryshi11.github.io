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

  studio["chalkboard-runner"]=root=>start(root,"Chalkboard runner. Press Space to jump the erasers.","Tap the board or press Space to jump. Clear each eraser to score a point. The first three jumps repeat with the same spacing on every run.",api=>{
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
    function draw(){
      const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#123e37");g.addColorStop(1,"#1b5146");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let i=0;i<114;i++){
        const x=rand(i+13)*W,sy=rand(i+189)*H;
        line(c,[[x,sy],[x+1+rand(i+96)*7,sy+.5]],"#e9f2d519",1);
      }
      const chalk="#d6e5cd72";
      c.font="italic 25px Georgia,serif";c.fillStyle=chalk;c.fillText("y = x²",672,77);
      line(c,[[550,138],[613,138],[550,92],[550,138]],chalk,2);
      line(c,[[558,137],[558,128],[551,128]],chalk,1.1);
      for(let j=0;j<6;j++){
        const x0=(j*204-distance*.19)%1200;
        line(c,[[x0,247],[x0+20,226],[x0+39,247]],"#cee0bc23",1.4);
      }
      c.fillStyle="#0d2e2a";c.fillRect(0,ground+1,W,H-ground);
      line(c,[[0,ground],[W,ground]],"#e5e7c7",3);
      for(let j=0;j<32;j++){const x=(j*34-(distance%34));line(c,[[x,ground+7],[x+6,ground+7]],"#e4e8ce6f",1);}
      for(const o of objects){
        const x=o.x-distance,top=ground-o.height;if(x< -100||x>W)continue;
        c.fillStyle="#755e5d";c.beginPath();c.roundRect(x,top,o.width,o.height,[4,4,2,2]);c.fill();
        c.fillStyle="#c8a77a";c.beginPath();c.roundRect(x-2,top-1,o.width+4,11,4);c.fill();
        for(let k=4;k<o.width-3;k+=8)line(c,[[x+k,top+17],[x+k+3,ground-3]],"#a59a85",1.3);
      }
      const jumpHeight=ground-radius-y;
      oval(c,runnerX,ground+1,Math.max(6,16-jumpHeight*.09),2.5,"#e6ecc773");
      for(let i=0;i<6;i++)oval(c,runnerX-19-i*5,y+3+Math.sin(distance*.08+i)*6,Math.max(.6,2-i*.2),1.3,"#e8db9c77");
      c.save();c.translate(runnerX,y);c.rotate(distance*.051);
      oval(c,0,0,radius,radius,"#f6e19d");oval(c,1,0,radius-3,radius-3,"#efd187");
      line(c,[[-5,-5],[-2,-10],[3,-8]],"#fff6d5",2.3);c.restore();
      const digits=String(score).padStart(2,"0");text(c,digits,26,60,pointsText>0?37:32,"#f6e5b4");text(c,"cleared",30,82,13,"#c3d4c4");
      const caption=mode==="ready"?"Space or tap to jump":mode==="over"?"Run complete · Retry":mode==="crash"?"Chalk down":paused?"Paused":"";
      if(caption){c.textAlign="center";text(c,caption,W/2,ground+66,24,"#f1e8c8");c.textAlign="left";}
    }
    return {draw,update:advance,running:()=>!paused&&(mode==="run"||mode==="crash"),tap:act,key:(k,repeat)=>{
      if(k===" "||k==="ArrowUp"||k==="Enter"){if(!repeat)act();return true;}
      if(k.toLowerCase()==="p"){if(!repeat)toggle();return true;}return false;
    }};
  });

  studio["pocket-aquarium"]=root=>start(root,"Pocket aquarium with two schools of fish.","Watch amber tetras and blue minnows cruise at different speeds. Choose a population to resize the schools. Pause freezes the fish, bubbles and plants together.",api=>{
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
    function swimmer(f){
      const tail=Math.sin(time*6+f.phase)*2.5;
      c.save();c.translate(f.x,f.y);c.scale(f.dir*f.scale,f.scale);
      const body=f.group?"#8dd8eb":"#e9a34d", fin=f.group?"#5895b3":"#c17e3c";
      c.fillStyle=fin;c.beginPath();c.moveTo(-11,0);c.lineTo(-21,-5+tail);c.lineTo(-18,tail);c.lineTo(-21,6+tail);c.closePath();c.fill();
      c.beginPath();c.moveTo(-4,-4);c.lineTo(2,-9);c.lineTo(6,-4);c.closePath();c.fill();
      oval(c,0,0,13,f.group?4.2:6,body);
      line(c,[[-7,0],[4,0],[9,-1]],f.group?"#d0f3f8":"#f7d078",1.4);
      oval(c,8,-1.7,1.6,1.6,"#25394b");c.restore();
    }
    function plant(bx,height,palette,stage){
      const y0=388;
      for(let j=0;j<5;j++){
        const x=bx+(j-2)*6, h=height*(.58+rand(stage+j)*.46);
        const bend=Math.sin(time*.68+stage+j*.32)*8;
        c.beginPath();c.moveTo(x,y0);c.bezierCurveTo(x-19+j*6,y0-h*.4,x+11+j*2,y0-h*.65,x+bend+(j-2)*13,y0-h);
        c.bezierCurveTo(x+17+j*2,y0-h*.61,x+7+j*2,y0-h*.31,x+3,y0);
        c.fillStyle=palette[j%palette.length];c.fill();
      }
    }
    function draw(){
      const water=c.createLinearGradient(0,0,0,H);water.addColorStop(0,"#79cdd3");water.addColorStop(.42,"#367e91");water.addColorStop(1,"#193e57");
      c.fillStyle=water;c.fillRect(0,0,W,H);
      for(let i=0;i<7;i++){
        const x=i*148-45+Math.sin(time*.18+i)*8;
        c.beginPath();c.moveTo(x,0);c.lineTo(x+31,0);c.lineTo(x-64,300);c.lineTo(x-100,300);c.fillStyle="#e8fcf50d";c.fill();
      }
      for(let i=0;i<9;i++){
        const x=i*119,y=325+rand(i+75)*42;
        oval(c,x,y,84+rand(i+41)*45,19+rand(i)*26,"#417183");
      }
      const bubbles=22;
      for(let i=0;i<bubbles;i++){
        const y=355-(rand(i+37)*380+time*(8+rand(i)*12))%380;
        const x=rand(i+62)*W+Math.sin(time*.8+i+y*.03)*4;
        c.beginPath();c.arc(x,y,1.5+rand(i+118)*3.3,0,TAU);c.lineWidth=1;c.strokeStyle="#c0ece680";c.stroke();
      }
      plant(141,82,["#448980","#519680"],25);plant(723,95,["#448980","#519680"],41);
      fish.forEach(swimmer);
      const floor=c.createLinearGradient(0,346,0,H);floor.addColorStop(0,"#bea987");floor.addColorStop(1,"#817c70");
      c.beginPath();c.moveTo(0,H);c.lineTo(0,350);c.bezierCurveTo(205,323,416,403,657,356);c.quadraticCurveTo(790,340,W,357);c.lineTo(W,H);c.fillStyle=floor;c.fill();
      for(let i=0;i<92;i++)oval(c,rand(i+315)*W,382+rand(i+42)*54,1+rand(i+22)*3.3,1.1,"#787e704d");
      for(let i=0;i<12;i++){
        const x=rand(i+131)*W,y=369+rand(i+171)*47;
        oval(c,x,y,8+rand(i+88)*14,4+rand(i+63)*6,i%2?"#7f938c":"#88948e",-.16);
      }
      plant(37,125,["#356c64","#437e6d","#5a9779"],3);plant(836,112,["#416c66","#51876e","#609276"],63);
      const surfaceY=10;
      for(let i=0;i<13;i++){
        const x=i*73+Math.sin(time*.32+i)*7;
        line(c,[[x,surfaceY],[x+17,surfaceY+Math.sin(time+i)*1.7],[x+38,surfaceY-1]],"#d8eece77",1.5);
      }
      c.fillStyle="#133f53cc";c.beginPath();c.roundRect(15,18,165,40,9);c.fill();
      text(c,fish.length+" fish"+(paused?" · Paused":""),27,44,17,"#eff4dc");
    }
    return {draw,update,running:()=>!paused,key:(k,repeat)=>{
      if(k!==" "&&k.toLowerCase()!=="p")return false;if(!repeat)pause();return true;
    }};
  });
})();

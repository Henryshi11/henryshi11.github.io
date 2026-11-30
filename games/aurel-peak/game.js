(() => {
  'use strict';
  const $=id=>document.getElementById(id), T=window.THREE;
  try{boot();}catch(e){$('error').hidden=false;$('error').textContent='The mountain needs WebGL. Open this file in a browser with hardware acceleration.';console.error(e);}
  function boot(){
    const canvas=$('world'),renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x92bedb);
    const scene=new T.Scene();scene.fog=new T.FogExp2(0xc3d7e3,.0034);
    scene.add(new T.HemisphereLight(0xe3efff,0xc5c8c1,1.45));
    const sun=new T.DirectionalLight(0xffeacb,2);sun.position.set(-.63,.58,-.48);scene.add(sun);
    const cam=new T.PerspectiveCamera(54,1,.12,5400),mountain=Mountain.create(T,scene),sky=PeakSky.create(T,scene);
    let origin=0;
    const localSnow=(x,z)=>Course.height(x,z-origin)+.33*origin;
    const boarder=PeakBoarder.create(T,scene,localSnow),effects=PeakEffects.create(T,scene,localSnow),audio=PeakAudio.create();
    const ride=Ride.create(mountain.contact,onEvent,mountain.clearance),{state,input,totals}=ride;
    const view=Object.create(state);
    function syncView(){
      const next=1536*Math.floor(Math.max(0,-state.z)/1536),delta=next-origin;
      if(delta){origin=next;cam.position.y+=delta*.33;cam.position.z+=delta;effects.shift(delta);boarder.shift(delta);}
      view.z=state.z+origin;view.y=state.y+.33*origin;view.groundY=state.groundY+.33*origin;
    }
    syncView();
    const keys=new Set(),orbit={yaw:0,pitch:0,active:false,id:null,x:0,y:0,last:-10};
    const orient=new T.Vector3(),look=new T.Vector3(),camTarget=new T.Vector3();
    let yaw=0,side=0,airCam=0,ready=false,lastNow=0,accum=0,hudTime=0,toastUntil=0,pad=null,jumpPointer=null,grabPointer=null;
    const wait=$('start'),profile=$('profile').querySelector('canvas'),graph=profile.getContext('2d');
    const notification=$('trick'), title=notification.querySelector('strong'),detail=notification.querySelector('small');
    function notice(name,sub,secs){title.textContent=name;detail.textContent=sub;toastUntil=state.time+secs;}
    function powder(count,intensity){effects.burst(state.x,state.y+.33*origin+.05,state.z+origin,count,intensity,.90,-Math.sin(state.heading)*state.speed*.40,-Math.cos(state.heading)*state.speed*.40);}
    function onEvent(kind,data){
      if(kind==='pop'){audio.playPop();powder(9,.55);notice(data,'',.7);}
      if(kind==='trick')notice(data,'',1.05);
      if(kind==='brush'&&state.speed>2.8){const strength=Course.smooth(2.8,23,state.speed);
        powder(Math.round(2+7*strength),.30+.39*strength);audio.playWhump(.11+.15*strength);}
      if(kind==='fall'){powder(30,1.13);audio.playWhump(1);notice(data,'',1.10);}
      if(kind==='land'){audio.playStomp(data.points>=230);powder(24,.97);notice(data.label,data.air.toFixed(1)+' s air'+(data.points?'  ·  +'+data.points:''),1.6);}

    }
    function start(){if(!ready||state.mode!=='intro')return;ride.start();document.body.dataset.mode='ride';audio.resume();canvas.focus({preventScroll:true});}
    function clearInput(){
      keys.clear();pad=null;jumpPointer=null;grabPointer=null;orbit.active=false;
      Object.assign(input,{held:false,grab:false,side:0,tuck:false,brake:false});$('pad').firstElementChild.style.transform='';
    }
    function restart(){
      if(!ready)return;
      clearInput();ride.reset();orbit.yaw=orbit.pitch=0;orbit.last=-10;yaw=side=airCam=0;lastNow=accum=0;
      toastUntil=0;title.textContent=detail.textContent='';syncView();effects.clearTrail(view.x,view.y,view.z);
      cameraStep(.016,true);start();
    }
    function guide(open){$('guide').hidden=!open;$('help').setAttribute('aria-expanded',String(open));clearInput();accum=0;}
    function sound(){audio.setEnabled(!audio.enabled);$('sound').setAttribute('aria-pressed',String(audio.enabled));$('sound').textContent=audio.enabled?'Sound on':'Sound off';}
    $('help').onclick=()=>guide($('guide').hidden);$('close').onclick=()=>guide(false);$('sound').onclick=sound;$('restart').onclick=()=>{guide(false);restart();};
    const captions=$('captions');
    function toggleCaptions(){const hidden=document.body.classList.toggle('quiet');
      captions.setAttribute('aria-pressed',String(!hidden));captions.textContent=hidden?'Trick captions off':'Trick captions on';}
    captions.onclick=toggleCaptions;
    wait.onclick=start;
    const playKeys=['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','KeyZ','KeyX','KeyC'];
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      if(e.code==='KeyH'&&!e.repeat){guide($('guide').hidden);return;}
      if(e.code==='Escape'){guide(false);return;}
      if(e.code==='KeyV'&&!e.repeat){toggleCaptions();return;}
      if(e.code==='KeyM'&&!e.repeat){sound();return;}
      if(e.code==='KeyR'&&!e.repeat){guide(false);restart();return;}
      if(!playKeys.includes(e.code)||!$('guide').hidden)return;
      if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
      e.preventDefault();if(e.repeat)return;start();if(state.mode!=='ride')return;
      keys.add(e.code);
      if(e.code==='Space')input.held=true;
      if(e.code==='KeyX')ride.trick('spin');if(e.code==='KeyC')ride.trick('flip');
    });
    window.addEventListener('keyup',e=>{const down=keys.delete(e.code);if(e.code==='Space'&&down){input.held=false;ride.jump();}});
    window.addEventListener('blur',clearInput);document.addEventListener('visibilitychange',()=>{clearInput();lastNow=accum=0;audio.update(state,false);});
    canvas.addEventListener('pointerdown',e=>{if(orbit.active)return;orbit.active=true;orbit.id=e.pointerId;orbit.x=e.clientX;orbit.y=e.clientY;canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener('pointermove',e=>{if(!orbit.active||orbit.id!==e.pointerId)return;
      orbit.yaw-=(e.clientX-orbit.x)*.005;orbit.yaw=Math.atan2(Math.sin(orbit.yaw),Math.cos(orbit.yaw));
      orbit.pitch=Course.clamp(orbit.pitch+(e.clientY-orbit.y)*.003,-.13,.58);orbit.x=e.clientX;orbit.y=e.clientY;orbit.last=state.time;});
    canvas.addEventListener('lostpointercapture',()=>orbit.active=false);
    if(matchMedia('(pointer: coarse)').matches)document.body.classList.add('touch');
    window.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')document.body.classList.add('touch');},{once:true});
    function movePad(e){if(!pad||e.pointerId!==pad.id)return;
      const rect=$('pad').getBoundingClientRect();pad.x=Course.clamp((e.clientX-rect.left-rect.width/2)/32,-1,1);pad.y=Course.clamp((e.clientY-rect.top-rect.height/2)/32,-1,1);
      $('pad').firstElementChild.style.transform='translate('+pad.x*24+'px,'+pad.y*24+'px)';}
    $('pad').onpointerdown=e=>{if(pad)return;$('pad').setPointerCapture(e.pointerId);pad={id:e.pointerId,x:0,y:0};movePad(e);};
    $('pad').onpointermove=movePad;$('pad').onlostpointercapture=()=>{pad=null;$('pad').firstElementChild.style.transform='';};
    $('tjump').onpointerdown=e=>{jumpPointer=e.pointerId;e.target.setPointerCapture(e.pointerId);input.held=true;};
    $('tjump').onpointerup=e=>{if(e.pointerId===jumpPointer){input.held=false;jumpPointer=null;ride.jump();}};
    $('tjump').onlostpointercapture=()=>{jumpPointer=null;input.held=keys.has('Space');};
    $('tgrab').onpointerdown=e=>{grabPointer=e.pointerId;e.target.setPointerCapture(e.pointerId);};
    $('tgrab').onlostpointercapture=()=>grabPointer=null;
    $('tspin').onpointerdown=()=>ride.trick('spin');$('tflip').onpointerdown=()=>ride.trick('flip');
    function sampleInput(){
      input.side=pad?pad.x:Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
      input.tuck=(pad&&pad.y<-.42)||keys.has('KeyW')||keys.has('ArrowUp');input.brake=(pad&&pad.y>.42)||keys.has('KeyS')||keys.has('ArrowDown');
      input.grab=keys.has('KeyZ')||grabPointer!==null;
    }
    const ease=(a,b,rate,dt)=>b+(a-b)*Math.exp(-rate*dt);
    function cameraStep(dt,snap=false){
      const state=view;
      const gap=Math.max(0,state.y-state.groundY),intro=state.mode==='intro',air=state.phase==='air';
      if(!orbit.active&&!intro&&state.time-orbit.last>1.6){orbit.yaw=ease(orbit.yaw,0,2.3,dt);orbit.pitch=ease(orbit.pitch,0,2.3,dt);}
      const drift=air?Math.min(1,gap/2):0;airCam=ease(airCam,drift,air?4:6,dt);
      yaw=ease(yaw,state.heading*.57,3.7,dt);
      side=ease(side,intro?2.48:2.08+airCam*.45-state.lean*.48,4.0,dt);
      const a=yaw+orbit.yaw, d=(intro?3.69:2.91)+state.speed*.031+airCam*.52;
      const offsetY=1.66+airCam*.15+orbit.pitch*d-state.landingPulse*.20;
      camTarget.set(state.x+Math.sin(a)*d+Math.cos(a)*side,state.y+offsetY,state.z+Math.cos(a)*d-Math.sin(a)*side);
      camTarget.y=Math.max(camTarget.y,localSnow(camTarget.x,camTarget.z)+.64);
      if(snap)cam.position.copy(camTarget);else cam.position.lerp(camTarget,1-Math.exp(-12*dt));
      const lead=intro?2.7:3.05, lookY=state.y+(intro?.80:.94)+(air?.04:0)-state.landingPulse*.15;
      const portrait=1-Course.smooth(.78,1.30,cam.aspect);
      const framing=side*((1-portrait)*.30-portrait*.91*lead/d);
      look.set(state.x-Math.sin(a)*lead+Math.cos(a)*framing,lookY-orbit.pitch*2,state.z-Math.cos(a)*lead-Math.sin(a)*framing);
      cam.lookAt(look);cam.rotateZ(state.lean*.027);
      const fov=52+(intro?0:Math.min(8,state.speed*.20))+airCam*1.2;
      cam.fov=snap?fov:ease(cam.fov,fov,4.0,dt);cam.updateProjectionMatrix();
    }
    function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.45));renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();}
    window.addEventListener('resize',resize);resize();cameraStep(.016,true);
    function drawProfile(){
      const w=profile.width,h=profile.height,s=-state.z,base=s-20,span=220;
      const top=Course.height(Course.center(base),-base);
      const lineY=at=>5+(top-Course.height(Course.center(at),-at))*.47;
      graph.clearRect(0,0,w,h);graph.beginPath();
      for(let i=0;i<=44;i++){const at=base+span*i/44,x=2+(w-4)*i/44,y=lineY(at);if(i)graph.lineTo(x,y);else graph.moveTo(x,y);}
      graph.strokeStyle='#375261';graph.lineWidth=2;graph.stroke();graph.lineTo(w-2,h);graph.lineTo(2,h);graph.closePath();
      graph.fillStyle='rgba(77,120,135,.16)';graph.fill();
      for(let id=Math.floor(base/Course.span);id<=Math.floor((base+span)/Course.span);id++)for(const l of Course.section(id).jumps){
        if(l.s<base||l.s>base+span)continue;graph.fillStyle='#bb783f';graph.fillRect((l.s-base)/span*w,lineY(l.s)-6,2,7);
      }
      graph.beginPath();graph.arc(2+20/span*(w-4),lineY(s),3.8,0,Math.PI*2);graph.fillStyle='#ad4b2e';graph.fill();
    }
    function frame(now){
      const dt=lastNow?Math.min(.09,(now-lastNow)/1000):1/60;lastNow=now;
      const active=state.mode==='ride'&&$('guide').hidden&&!document.hidden;
      if(!document.hidden)state.time+=dt;
      if(active){sampleInput();accum+=dt;while(accum>=1/120){ride.tick(1/120);accum-=1/120;}}
      syncView();mountain.updateGround(state.z,origin);Course.normal(state.x,state.z,orient);boarder.update(dt,view,orient);cameraStep(dt);sky.update(cam.position,state.time,-state.z);
      effects.update(active?dt:0,view,cam.position,cam.quaternion);audio.update(state,active);
      if(toastUntil&&state.time>toastUntil){title.textContent=detail.textContent='';toastUntil=0;}
      if((hudTime+=dt)>.09){hudTime=0;$('sector').textContent=Course.zone(-state.z).toUpperCase();$('speed').textContent=Math.round(state.speed*3.6);
        $('dist').textContent=(-state.z<1000?Math.max(0,Math.round(-state.z))+' m':(-state.z/1000).toFixed(2)+' km');$('charge').firstElementChild.style.width=Math.round(state.crouch*100)+'%';drawProfile();}
      renderer.render(scene,cam);requestAnimationFrame(frame);
    }
    sky.ready.then(()=>{ready=true;wait.disabled=false;wait.textContent='Drop in  ↗';});
    drawProfile();requestAnimationFrame(frame);
  }
})();

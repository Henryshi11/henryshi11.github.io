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
    const prevTarget=new T.Vector3();
    const localSnow=(x,z)=>Course.height(x,z-origin)+.33*origin;
    const boarder=PeakBoarder.create(T,scene,localSnow),effects=PeakEffects.create(T,scene,localSnow),audio=PeakAudio.create();
    const ride=Ride.create(mountain.contact,onEvent,mountain.clearance),{state,input,totals}=ride;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const race=Halo.create(ride,onCheckpoint),{run}=race,drawRace=HaloArt.create(T,scene,reduced);
    const view=Object.create(state);
    const format=n=>n.toLocaleString('en-CA');
    const track=Halo.gates.map(()=>document.createElement('i'));
    $('ringBar').append(...track);
    let showPath=true;
    function showBest(){
      $('best').hidden=!run.best;
      $('path').hidden=!run.best;
      if(run.best)$('best').textContent='Personal best  ·  '+format(run.best.score)+' pts  /  '+run.best.time.toFixed(2)+' s';
    }
    showBest();
    function syncView(){
      const next=1536*Math.floor(Math.max(0,-state.z)/1536),delta=next-origin;
      if(delta){origin=next;cam.position.y+=delta*.33;cam.position.z+=delta;prevTarget.y+=delta*.33;prevTarget.z+=delta;effects.shift(delta);boarder.shift(delta);}
      view.z=state.z+origin;view.y=state.y+.33*origin;view.groundY=state.groundY+.33*origin;
    }
    syncView();
    const keys=new Set(),orbit={yaw:0,pitch:0,active:false,id:null,x:0,y:0,last:-10};
    const orient=new T.Vector3(),look=new T.Vector3(),camTarget=new T.Vector3();
    let yaw=0,side=0,airCam=0,slopeCam=0,boostCam=0,ready=false,lastNow=0,accum=0,hudTime=0,toastUntil=0,boostUntil=0,pad=null,jumpPointer=null,grabPointer=null;
    const landing=$('landing'),meter=landing.querySelector('i'),charge=$('charge').firstElementChild;
    landing.style.setProperty('--target',(100*(1-Ride.pumpWindow/Ride.cueTime))+'%');
    const wait=$('start'),profile=$('profile').querySelector('canvas'),graph=profile.getContext('2d');
    const notification=$('trick'), title=notification.querySelector('strong'),detail=notification.querySelector('small');
    function notice(name,sub,secs){title.textContent=name;detail.textContent=sub;toastUntil=state.time+secs;}
    function powder(count,intensity){effects.burst(state.x,state.y+.33*origin+.05,state.z+origin,count,intensity,.90,-Math.sin(state.heading)*state.speed*.40,-Math.cos(state.heading)*state.speed*.40);}
    function onCheckpoint(kind,data){
      if(kind==='gate'){
        const {passed,perfect,index,split,points}=data;
        track[index-1].className=perfect?'perfect':passed?'hit':'miss';
        let sub=passed?'+'+points+(run.chain>1?'  ·  '+run.chain+' in a row':''):'Chain reset';
        if(split!==null)sub+='   /   '+(split>=0?'+':'−')+Math.abs(split).toFixed(2)+' s';
        notice(perfect?'Bullseye':passed?'Through the arch':'Missed arch',sub,1.22);
        if(passed)audio.playGate(run.chain,perfect);
      }
      if(kind==='finish'){
        document.body.dataset.mode='finish';
        $('result').hidden=false;
        $('award').textContent=run.newBest?'New personal best':'Crown Ridge  /  1,152 m';
        $('resultTitle').textContent=run.hits===Halo.gates.length?'All arches cleared':'Run complete';
        $('finalPoints').textContent=format(run.score)+' pts';
        $('breakdown').textContent=format(run.ringPoints)+' arches  +  '+format(run.trickPoints)+' air  +  '+format(run.bonus)+' time';
        const rows=[['Arches',run.hits+' / '+Halo.gates.length],['Bullseyes',run.perfect],
          ['Longest chain',run.longest],['Falls',run.fallCount],['Time',run.elapsed.toFixed(2)+' s']];
        $('stats').replaceChildren();
        for(const [k,v] of rows){
          const label=document.createElement('dt'),value=document.createElement('dd');
          label.textContent=k;value.textContent=v;$('stats').append(label,value);
        }
        $('personal').textContent=!run.saved?'Best line saved for this session.':
          run.newBest&&showPath?'Follow the blue trail of this run on your next ride.':'Personal best · '+format(run.best.score)+' pts';
        clearInput();audio.playGate(4,true);
        $('retry').focus({preventScroll:true});
      }
    }
    function onEvent(kind,data){
      if(kind==='release'){boostUntil=state.time+.68;audio.playRelease(data);}
      if(kind==='pop'){
        audio.playPop(state.popPower);powder(8+Math.round(8*state.popPower),.45+.25*state.popPower);
        const gate=Halo.gates[run.index];
        if(!run.trial||!gate||Math.abs(-state.z-gate.s)>1)notice(data,'',.7);
      }
      if(kind==='trick')notice(data,'',1.05);
      if(kind==='brush'&&state.speed>2.8){const strength=Course.smooth(2.8,23,state.speed);
        powder(Math.round(2+7*strength),.30+.39*strength);audio.playWhump(.11+.15*strength);}
      if(kind==='fall'){race.fall();powder(30,1.13);audio.playWhump(1);notice(data,'',1.10);}
      if(kind==='land'){
        const scored=race.landing(data);
        audio.playStomp(data.points>=230,data.pumped,data.impact);powder(Math.round(8+23*data.impact),.46+data.impact*.66);
        notice(data.label,(data.pumped?'Landing boost  ·  ':'')+data.air.toFixed(1)+' s air'+(scored?'  ·  +'+scored:''),1.6);
      }

    }
    function start(trial=true){
      if(!ready||state.mode!=='intro'||!$('guide').hidden)return;
      race.reset(trial);
      for(const dot of track)dot.className='';
      $('runLabel').textContent=trial?'Halo Run':'Freeride';
      $('ringBar').hidden=$('clock').hidden=$('gateHint').hidden=!trial;
      $('scoreboard').hidden=false;$('summit').hidden=false;
      ride.start();document.body.dataset.mode='ride';audio.resume();
      canvas.focus({preventScroll:true});hudTime=1;
    }
    function clearInput(){
      keys.clear();pad=null;jumpPointer=null;grabPointer=null;orbit.active=false;
      Object.assign(input,{held:false,grab:false,side:0,tuck:false,brake:false});$('pad').firstElementChild.style.transform='';
    }
    function summit(){
      if(!ready)return;
      guide(false);clearInput();ride.reset();race.reset(false);
      $('scoreboard').hidden=$('summit').hidden=$('result').hidden=true;
      document.body.dataset.mode='intro';showBest();
      orbit.yaw=orbit.pitch=0;orbit.last=-10;yaw=side=airCam=slopeCam=boostCam=0;lastNow=accum=boostUntil=0;
      landing.hidden=true;$('tjump').classList.remove('window');
      toastUntil=0;title.textContent=detail.textContent='';syncView();effects.clearTrail(view.x,view.y,view.z);
      cameraStep(.016,true);wait.focus({preventScroll:true});
    }
    function restart(){
      const trial=state.mode==='intro'||run.trial; summit();start(trial);
    }
    function guide(open){
      if(run.finished)return;
      $('guide').hidden=!open;$('help').setAttribute('aria-expanded',String(open));
      $('guideTitle').textContent=state.mode==='intro'?'Controls':'Paused';
      $('touch').inert=$('intro').inert=open;
      canvas.inert=open;
      clearInput();lastNow=accum=0;
      if(open){audio.update(state,false);$('close').focus({preventScroll:true});}
      else (state.mode==='ride'?canvas:wait).focus({preventScroll:true});
    }
    $('retry').onclick=restart;
    $('finishHome').onclick=$('summit').onclick=summit;
    $('path').onclick=()=>{
      showPath=!showPath;$('path').setAttribute('aria-pressed',String(showPath));
      $('path').textContent=showPath?'Best line on':'Best line off';
    };
    function sound(){
      audio.setEnabled(!audio.enabled);$('sound').setAttribute('aria-pressed',String(audio.enabled));
      if(state.mode==='ride'&&$('guide').hidden)canvas.focus({preventScroll:true});
    }
    $('help').onclick=()=>guide($('guide').hidden);$('close').onclick=()=>guide(false);$('sound').onclick=sound;$('restart').onclick=()=>{guide(false);restart();};
    const captions=$('captions');
    function toggleCaptions(){const hidden=document.body.classList.toggle('quiet');
      captions.setAttribute('aria-pressed',String(!hidden));captions.textContent=hidden?'Trick captions off':'Trick captions on';}
    captions.onclick=toggleCaptions;
    wait.onclick=()=>start(true);
    $('free').onclick=()=>start(false);
    const playKeys=['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','KeyZ','KeyX','KeyC'];
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      if(run.finished){
        if(e.code==='Escape')summit();
        if(e.code==='KeyR'&&!e.repeat)restart();
        if(e.code==='Tab'){e.preventDefault();(document.activeElement===$('retry')?$('finishHome'):$('retry')).focus();}
        return;
      }
      if(e.code==='KeyH'&&!e.repeat){guide($('guide').hidden);return;}
      if(e.code==='Escape'){guide($('guide').hidden&&state.mode==='ride');return;}
      if(e.code==='KeyV'&&!e.repeat){toggleCaptions();return;}
      if(e.code==='KeyM'&&!e.repeat){sound();return;}
      if(e.code==='KeyR'&&!e.repeat){guide(false);restart();return;}
      if(!playKeys.includes(e.code)||!$('guide').hidden)return;
      if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
      e.preventDefault();if(e.repeat)return;start();if(state.mode!=='ride')return;
      keys.add(e.code);
      if(e.code==='Space')ride.press();
      if(e.code==='KeyX')ride.trick('spin');if(e.code==='KeyC')ride.trick('flip');
    });
    window.addEventListener('keyup',e=>{const down=keys.delete(e.code);if(e.code==='Space'&&down){input.held=false;ride.jump();}});
    window.addEventListener('blur',clearInput);
    document.addEventListener('visibilitychange',()=>{
      clearInput();lastNow=accum=0;audio.update(state,false);
      if(document.hidden&&state.mode==='ride'&&!run.finished)guide(true);
    });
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
    $('tjump').onpointerdown=e=>{if(jumpPointer!==null)return;jumpPointer=e.pointerId;e.target.setPointerCapture(e.pointerId);ride.press();};
    $('tjump').onpointerup=e=>{if(e.pointerId===jumpPointer){input.held=false;jumpPointer=null;ride.jump();}};
    $('tjump').onlostpointercapture=()=>{jumpPointer=null;input.held=keys.has('Space');};
    $('tgrab').onpointerdown=e=>{grabPointer=e.pointerId;e.target.setPointerCapture(e.pointerId);};
    $('tgrab').onlostpointercapture=()=>grabPointer=null;
    $('tspin').onpointerdown=()=>ride.trick('spin');$('tflip').onpointerdown=()=>ride.trick('flip');
    function sampleInput(){
      // A narrow quiet zone makes it possible to tuck straight on a phone.
      input.side=pad?Math.sign(pad.x)*Math.max(0,(Math.abs(pad.x)-.085)/.915)**1.24:Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
      input.tuck=(pad&&pad.y<-.42)||keys.has('KeyW')||keys.has('ArrowUp');input.brake=(pad&&pad.y>.42)||keys.has('KeyS')||keys.has('ArrowDown');
      input.grab=keys.has('KeyZ')||grabPointer!==null;
    }
    const ease=(a,b,rate,dt)=>b+(a-b)*Math.exp(-rate*dt);
    function cameraStep(dt,snap=false){
      const state=view;
      const gap=Math.max(0,state.y-state.groundY),intro=state.mode==='intro',air=state.phase==='air';
      if(!orbit.active&&!intro&&state.time-orbit.last>1.6){orbit.yaw=ease(orbit.yaw,0,2.3,dt);orbit.pitch=ease(orbit.pitch,0,2.3,dt);}
      const drift=air?Math.min(1,gap/2):0;airCam=ease(airCam,drift,air?4:6,dt);
      const forward=Course.smooth(6,38,state.speed),bend=Course.clamp(state.turnRate,-1.85,1.85);
      const impulse=reduced?0:Math.max(state.drivePulse,state.releaseLoad*.75);
      boostCam=ease(boostCam,impulse,impulse>boostCam?18:6,dt);
      yaw=ease(yaw,state.heading*.63+(reduced?0:bend*.045),5.35,dt);
      const ahead=localSnow(state.x-Math.sin(yaw)*6,state.z-Math.cos(yaw)*6)-state.groundY;
      slopeCam=ease(slopeCam,intro||reduced?0:Course.clamp((ahead+1.8)*.085,-.3,.32),6,dt);
      const portrait=1-Course.smooth(.78,1.30,cam.aspect);
      const shoulder=intro?.46:((run.trial?1.12:1.63)+airCam*.4-state.lean*.6)*(1-.71*portrait);
      side=snap?shoulder:ease(side,shoulder,5.3,dt);
      const a=yaw+orbit.yaw, d=(intro?3.69+portrait*.36:3.00)+state.speed*.021+airCam*.45+boostCam*.18;
      const offsetY=1.66+airCam*.35+orbit.pitch*d-(reduced?0:state.landingPulse*.28+forward*.20+boostCam*.09);
      camTarget.set(state.x+Math.sin(a)*d+Math.cos(a)*side,state.y+offsetY,state.z+Math.cos(a)*d-Math.sin(a)*side);
      camTarget.y=Math.max(camTarget.y,localSnow(camTarget.x,camTarget.z)+.64);
      // Integrate a moving camera target instead of a stationary endpoint so
      // the chase distance stays consistent on slower frames and fast turns.
      if(snap)cam.position.copy(camTarget);
      else if(dt>0){
        const r=13.5*dt,e=Math.exp(-r),u=(1-e)/r;
        cam.position.multiplyScalar(e).addScaledVector(prevTarget,u-e).addScaledVector(camTarget,1-u);
        cam.position.y=Math.max(cam.position.y,localSnow(cam.position.x,cam.position.z)+.53);
      }
      prevTarget.copy(camTarget);
      const compact=1-Course.smooth(540,835,innerHeight);
      const lead=intro?2.7:3.05+forward*.46, lookY=state.y+(intro?.77-(1.00+.53*compact)*portrait:.61)+slopeCam-airCam*.23-(reduced?0:state.landingPulse*.17);
      const framing=intro?-1.16+.84*portrait:side*((1-portrait)*.21-portrait*.98*lead/d);
      look.set(state.x-Math.sin(a)*lead+Math.cos(a)*framing,lookY-orbit.pitch*2,state.z-Math.cos(a)*lead-Math.sin(a)*framing);
      cam.lookAt(look);cam.rotateZ(reduced?0:state.lean*.062-bend*.008);
      const fov=52+(intro?0:reduced?6:1+12*Course.smooth(12,40,state.speed)+airCam*1.7+boostCam*4.4);
      cam.fov=snap?fov:ease(cam.fov,fov,boostCam>.12?9:4.8,dt);cam.updateProjectionMatrix();
    }
    let needsDraw=true;
    function resize(){
      const pixelBudget=document.body.classList.contains('touch')?1230000:2050000;
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.45,Math.sqrt(pixelBudget/(innerWidth*innerHeight))));
      renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
      needsDraw=true;
    }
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
      if((run.finished||!$('guide').hidden)&&!needsDraw){
        if(lastNow)audio.update(state,false);
        lastNow=0;requestAnimationFrame(frame);return;
      }
      needsDraw=false;
      const dt=lastNow?Math.min(.09,(now-lastNow)/1000):1/60;lastNow=now;
      const active=state.mode==='ride'&&!run.finished&&$('guide').hidden&&!document.hidden;
      if(!document.hidden&&$('guide').hidden&&!run.finished)state.time+=dt;
      if(active){sampleInput();accum+=dt;while(accum>=1/120&&!run.finished){race.tick(1/120);accum-=1/120;}}
      syncView();
      const dusk=run.trial?Course.smooth(120,Halo.courseLength,-state.z):.5-.5*Math.cos(Math.max(0,-state.z)/790);
      mountain.updateGround(state.z,origin,dusk);Course.normal(state.x,state.z,orient);
      boarder.update(dt,view,orient);cameraStep(dt);sky.update(cam.position,state.time,-state.z,dusk);
      drawRace(state,run,showPath);
      effects.update(active?dt:0,view,cam.position,cam.quaternion,dusk);audio.update(state,active&&!run.finished);
      const imminent=active&&!run.finished&&state.phase==='air'&&!state.braking&&state.speed>7&&state.airTime+state.landingETA>.36&&state.landingETA<Ride.cueTime;
      const tap=imminent&&state.landingETA<=Ride.pumpWindow;
      landing.hidden=!imminent;
      $('tjump').classList.toggle('window',tap);
      if(imminent){
        landing.classList.toggle('window',tap);
        meter.style.transform='scaleX('+Course.clamp(1-state.landingETA/Ride.cueTime,0,1)+')';
      }
      const jumpLoad=state.crouch>.015;
      charge.classList.toggle('edge',!jumpLoad);
      charge.style.transform='scaleX('+(jumpLoad?state.crouch:state.edgeLoad)+')';
      if(toastUntil&&state.time>toastUntil){title.textContent=detail.textContent='';toastUntil=0;}
      if((hudTime+=dt)>.09){hudTime=0;$('sector').textContent=state.time<boostUntil?'Edge boost':Course.zone(-state.z).toUpperCase();$('speed').textContent=Math.round(state.speed*3.6);
        $('dist').textContent=(-state.z<1000?Math.max(0,Math.round(-state.z))+' m':(-state.z/1000).toFixed(2)+' km');drawProfile();
        $('points').textContent=format(run.score);
        $('multiplier').textContent=race.multiplier()>1?'×'+race.multiplier():'';
        if(run.trial){
          $('clock').textContent=run.elapsed.toFixed(1)+' s';
          const gate=Halo.gates[run.index];
          const dx=gate?gate.x-state.x:0;
          const dir=Math.abs(dx)<2?'↑':dx<0?'←':'→';
          $('gateHint').textContent=gate?
            'Arch '+(run.index+1)+'  '+dir+'  '+Math.ceil(gate.s+state.z)+' m':
            'Finish  ·  '+Math.max(0,Math.ceil(Halo.courseLength+state.z))+' m';
        }
      }
      renderer.render(scene,cam);requestAnimationFrame(frame);
    }
    sky.ready.then(()=>{ready=true;wait.disabled=$('free').disabled=false;wait.textContent='Start run  ↗';});
    drawProfile();requestAnimationFrame(frame);
  }
})();

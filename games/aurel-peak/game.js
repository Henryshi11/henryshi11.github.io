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
    const ride=Ride.create(mountain.contact,onEvent,mountain.clearance),{state,input}=ride;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const descent=Endless.create(ride,onAward),{run}=descent,art=CoinArt.create(T,scene,reduced);
    const pack=PeakPack.create(T,scene,cam,$('remark')),snowcoat=PeakCoat.create(T,scene,boarder);
    const view=Object.create(state);
    const coach=PeakCoach.create(ride);
    const weather=PeakWeather.create(T,scene,cam,matchMedia('(pointer: coarse)').matches||reduced);
    let readyTurn=-2.22;
    const noonTone=0xffeacb,coldTone=new T.Color(0xc2dbff),sunlit=new T.Color(noonTone);
    const format=n=>n.toLocaleString('en-CA');
    const pops=$('rewards'),popups=[];
    function clearRewards(){
      pops.replaceChildren();popups.length=0;
    }
    function floatScore(data){
      const coin=!!data.coin,el=document.createElement('div');
      el.className=coin?'coin-pop':'move-pop';
      const value=document.createElement('b');
      value.textContent='+'+data.points;
      el.append(value);
      const lane=coin?'coin':'move';
      for(const old of popups)if(old.lane===lane){
        old.offset+=coin?1.02:1.26;
        if(coin||old.offset>1.3)old.life=0;
      }
      popups.push({el,lane,time:state.time,life:coin?.42:1.14,offset:0});
      pops.append(el);
    }
    function updateRewards(){
      for(let j=popups.length-1;j>=0;j--){
        const p=popups[j],t=p.life?(state.time-p.time)/p.life:1;
        if(t>=1){p.el.remove();popups.splice(j,1);continue;}
        const travel=reduced?0:t*(p.lane==='coin'?1.05:.58);
        p.el.style.transform='translate(-50%,'+(-travel-p.offset)+'em) scale('+(reduced?1:1+.16*Math.sin(Math.min(1,t*3.6)*Math.PI))+')';
        p.el.style.opacity=1-Course.smooth(.57,1,t);
      }
    }
    window.addEventListener('pagehide',descent.save);
    function syncView(){
      const next=1536*Math.floor(Math.max(0,-state.z)/1536),delta=next-origin;
      if(delta){origin=next;cam.position.y+=delta*.33;cam.position.z+=delta;prevTarget.y+=delta*.33;prevTarget.z+=delta;effects.shift(delta);boarder.shift(delta);}
      view.heading=state.heading+readyTurn;
      view.z=state.z+origin;view.y=state.y+.33*origin;view.groundY=state.groundY+.33*origin;
    }
    syncView();
    const keys=new Set(),orbit={yaw:0,pitch:0,active:false,id:null,x:0,y:0,last:-10};
    const orient=new T.Vector3(),look=new T.Vector3(),camTarget=new T.Vector3();
    let wipeCam=0,yaw=0,side=0,airCam=0,slopeCam=0,boostCam=0,ready=false,lastNow=0,accum=0,pad=null,jumpPointer=null,grabPointer=null;
    const glass=$('stormGlass'),wait=$('start'),pause=$('guide');
    let mist=0;
    function powder(count,intensity){effects.burst(state.x,state.y+.33*origin+.05,state.z+origin,count,intensity,.90,-Math.sin(state.heading)*state.speed*.40,-Math.cos(state.heading)*state.speed*.40);}
    function onAward(data){
      if(data.coin){
        art.collect(data.coin);audio.playCoin(data.note);
      }else if(data.kind!=='boost')audio.playTrick(data.points>=300);
      floatScore(data);
    }
    function onEvent(kind,data){
      if(kind==='release')audio.playRelease(data);
      if(kind==='pop'){
        audio.playPop(state.popPower);powder(8+Math.round(8*state.popPower),.45+.25*state.popPower);
        descent.takeoff();
      }
      if(kind==='award')descent.award(data);
      if(kind==='brush'&&state.speed>2.8){const strength=Course.smooth(2.8,23,state.speed);
        powder(Math.round(2+7*strength),.30+.39*strength);audio.playWhump(.11+.15*strength);}
      if(kind==='fall'){
        run.fallCount++;powder(13,.84);audio.playWhump(.84);
        clearRewards();
      }
      if(kind==='thud'){
        audio.playRoll(data.beat,data.strength,data.side);
        powder(6+Math.round(data.strength*6),.52+data.strength*.28);
      }
      if(kind==='shake'){
        effects.burst(state.x,state.y+.33*origin+.64,state.z+origin,9,.54,.64,0,-state.speed*.22);
        audio.playWhump(.17);
      }
      if(kind==='land'){
        audio.playStomp(data.points>=230,data.pumped,data.impact);powder(Math.round(8+23*data.impact),.46+data.impact*.66);
      }
    }
    function start(){
      if(!ready||state.mode!=='intro')return;
      descent.reset();pack.reset();clearRewards();ride.start();
      document.body.dataset.mode='ride';audio.resume();
      canvas.focus({preventScroll:true});
    }
    function clearInput(){
      ride.clearMoves();
      keys.clear();pad=null;jumpPointer=null;grabPointer=null;orbit.active=false;
      Object.assign(input,{held:false,grab:false,side:0,tuck:false,brake:false});$('pad').firstElementChild.style.transform='';
    }
    function summit(){
      if(!ready)return;
      guide(false);clearInput();ride.reset();descent.reset();clearRewards();pack.reset();
      document.body.dataset.mode='intro';
      wipeCam=orbit.yaw=orbit.pitch=0;orbit.last=-10;yaw=side=airCam=slopeCam=boostCam=0;
      lastNow=accum=0;readyTurn=-2.22;
      syncView();effects.clearTrail(view.x,view.y,view.z);
      cameraStep(.016,true);wait.focus({preventScroll:true});
    }
    function restart(){summit();start();}
    function guide(open){
      if(state.mode!=='ride'||pause.hidden!==open)return;
      pause.hidden=!open;
      document.body.classList.toggle('reading',open);
      canvas.inert=$('touch').inert=open;
      clearInput();lastNow=accum=0;
      if(open){
        $('points').textContent=format(run.score)+' pts';
        descent.save();audio.update(state,false);
        $('close').focus({preventScroll:true});
      }else canvas.focus({preventScroll:true});
    }
    function sound(){
      audio.setEnabled(!audio.enabled);
      $('sound').setAttribute('aria-pressed',String(audio.enabled));
    }
    $('summit').onclick=summit;$('close').onclick=()=>guide(false);
    $('sound').onclick=sound;$('restart').onclick=restart;
    wait.onclick=start;
    function pressJump(){ride.press();}
    function releaseJump(){
      const wasDown=input.held;input.held=false;
      if(wasDown)ride.jump();
    }
    const playKeys=['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','KeyZ','KeyX','KeyC','KeyF'];
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      if(e.code==='KeyH'||e.code==='Escape'){
        if(!e.repeat)guide(pause.hidden);
        return;
      }
      if(e.code==='KeyM'&&!e.repeat){sound();return;}
      if(e.code==='KeyR'&&!e.repeat&&state.mode==='ride'){restart();return;}
      if(!pause.hidden)return;
      if(state.mode==='ride'&&!e.repeat){
        if(e.code==='KeyG'){coach.toggle();return;}
        if(e.code==='KeyV'){document.body.classList.toggle('quiet');return;}
      }
      if(e.code==='Enter'&&state.mode==='intro'){e.preventDefault();if(!e.repeat)start();return;}
      if(!playKeys.includes(e.code))return;
      if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
      e.preventDefault();if(e.repeat)return;start();if(state.mode!=='ride')return;
      keys.add(e.code);
      if(e.code==='Space')pressJump();
      if(e.code==='KeyZ')ride.trick('grab');
      if(e.code==='KeyF')ride.trick('cork');
      if(e.code==='KeyX')ride.trick('spin');if(e.code==='KeyC')ride.trick('flip');
    });
    window.addEventListener('keyup',e=>{const down=keys.delete(e.code);if(e.code==='Space'&&down)releaseJump();});
    window.addEventListener('blur',clearInput);
    document.addEventListener('visibilitychange',()=>{
      clearInput();lastNow=accum=0;audio.update(state,false);
      if(document.hidden&&state.mode==='ride')guide(true);
    });
    // Tap once to pause. Orbit gestures and the touch pad never open the menu.
    canvas.addEventListener('pointerdown',e=>{
      if(orbit.active||e.button!==0)return;
      Object.assign(orbit,{active:true,id:e.pointerId,x:e.clientX,y:e.clientY,moved:0});
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove',e=>{
      if(!orbit.active||orbit.id!==e.pointerId)return;
      const dx=e.clientX-orbit.x,dy=e.clientY-orbit.y;
      orbit.moved+=Math.hypot(dx,dy);
      orbit.x=e.clientX;orbit.y=e.clientY;
      if(orbit.moved<6)return;
      orbit.yaw-=dx*.005;orbit.yaw=Math.atan2(Math.sin(orbit.yaw),Math.cos(orbit.yaw));
      orbit.pitch=Course.clamp(orbit.pitch+dy*.003,-.13,.58);orbit.last=state.time;
    });
    // Wait for the click so the same tap cannot also activate Resume.
    canvas.addEventListener('click',()=>{
      if(orbit.moved<6&&state.mode==='ride'&&!pad&&jumpPointer===null&&grabPointer===null)guide(true);
    });
    canvas.addEventListener('lostpointercapture',e=>{if(orbit.id===e.pointerId)orbit.active=false;});
    if(matchMedia('(pointer: coarse)').matches)document.body.classList.add('touch');
    window.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch')document.body.classList.add('touch');
    });
    function movePad(e){if(!pad||e.pointerId!==pad.id)return;
      const rect=$('pad').getBoundingClientRect();pad.x=Course.clamp((e.clientX-rect.left-rect.width/2)/32,-1,1);pad.y=Course.clamp((e.clientY-rect.top-rect.height/2)/32,-1,1);
      $('pad').firstElementChild.style.transform='translate('+pad.x*24+'px,'+pad.y*24+'px)';}
    $('pad').onpointerdown=e=>{if(pad)return;$('pad').setPointerCapture(e.pointerId);pad={id:e.pointerId,x:0,y:0};movePad(e);};
    $('pad').onpointermove=movePad;$('pad').onlostpointercapture=()=>{pad=null;$('pad').firstElementChild.style.transform='';};
    $('tjump').onpointerdown=e=>{if(jumpPointer!==null)return;jumpPointer=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);pressJump();};
    $('tjump').onpointerup=e=>{if(e.pointerId===jumpPointer){jumpPointer=null;releaseJump();}};
    $('tjump').onlostpointercapture=()=>{jumpPointer=null;input.held=keys.has('Space');};
    $('tgrab').onpointerdown=e=>{grabPointer=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);ride.trick('grab');};
    $('tgrab').onlostpointercapture=()=>grabPointer=null;
    $('tcork').onpointerdown=()=>ride.trick('cork');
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
      const down=state.phase==='tumble'||state.phase==='recover';
      wipeCam=ease(wipeCam,down?1-Course.smooth(.56,1,state.recoverProgress):0,down?6:4,dt);
      const drift=air?Math.min(1,gap/2):0;airCam=ease(airCam,drift,air?4:6,dt);
      const forward=Course.smooth(6,38,state.speed),bend=Course.clamp(state.turnRate,-1.85,1.85);
      const impulse=reduced?0:Math.max(state.drivePulse,state.releaseLoad*.75);
      boostCam=ease(boostCam,impulse,impulse>boostCam?18:6,dt);
      yaw=ease(yaw,(state.heading-readyTurn)*.63+(reduced?0:bend*.045),5.35,dt);
      const ahead=localSnow(state.x-Math.sin(yaw)*6,state.z-Math.cos(yaw)*6)-state.groundY;
      slopeCam=ease(slopeCam,intro||reduced?0:Course.clamp((ahead+1.8)*.085,-.3,.32),6,dt);
      const portrait=1-Course.smooth(.78,1.30,cam.aspect);
      // Close the gap to the rider above the lip and widen out again
      // before contact. Never tighten the shot on a small hop.
      const focus=intro||reduced?0:airCam*Course.smooth(1.15,5.9,gap)*(1-.84*portrait);
      const shoulder=intro?0:(-.86-airCam*.21-state.lean*.34-wipeCam*.63)*(1-.37*portrait);
      side=snap?shoulder:ease(side,shoulder,5.3,dt);
      const a=yaw+orbit.yaw;
      const d=(intro?2.98+portrait*.82:3.33+.14*portrait)+state.speed*.013+airCam*.35+boostCam*.18-focus*(.48+.009*state.speed)+wipeCam*.63;
      const offsetY=(intro?1.04:1.99)+airCam*.49-focus*.53+orbit.pitch*d-(reduced?0:state.landingPulse*.16+forward*.17+boostCam*.09)+wipeCam*.82;
      camTarget.set(state.x+Math.sin(a)*d+Math.cos(a)*side,state.y+offsetY,state.z+Math.cos(a)*d-Math.sin(a)*side);
      camTarget.y=Math.max(camTarget.y,localSnow(camTarget.x,camTarget.z)+.64);
      // Integrate a moving camera target instead of a stationary endpoint so
      // the chase distance stays consistent on slower frames and fast turns.
      if(snap)cam.position.copy(camTarget);
      else if(dt>0){
        const r=13.5*dt,e=Math.exp(-r),u=(1-e)/r;
        cam.position.multiplyScalar(e).addScaledVector(prevTarget,u-e).addScaledVector(camTarget,1-u);
        cam.position.y=Math.max(cam.position.y,localSnow(cam.position.x,cam.position.z)+.53);
        // Clear the crest between the lens and the rider during a low roll.
        if(wipeCam>.1){
          for(let i=1;i<=5;i++){
            const t=i/6,x=state.x+t*(cam.position.x-state.x),z=state.z+t*(cam.position.z-state.z);
            const floor=localSnow(x,z)+.21;
            cam.position.y=Math.max(cam.position.y,state.y+.19+(floor-state.y-.19)/t);
          }
        }
      }
      prevTarget.copy(camTarget);
      const lead=intro?2.7:3.48+forward*.53, lookY=state.y+(intro?.22-.18*portrait:.88-.23*portrait)+slopeCam-airCam*.19-.42*wipeCam-(reduced?0:state.landingPulse*.17);
      const framing=intro?-.42+.49*portrait:side*((1-portrait)*.21-portrait*.55*lead/d);
      look.set(state.x-Math.sin(a)*lead+Math.cos(a)*framing,lookY-orbit.pitch*2,state.z-Math.cos(a)*lead-Math.sin(a)*framing);
      cam.lookAt(look);cam.rotateZ(reduced?0:state.lean*.062-bend*.008);
      const fov=51+(intro?5:reduced?6:1+10*Course.smooth(12,40,state.speed)+airCam*1.7+boostCam*4.4-focus*4.2);
      cam.fov=snap?fov:ease(cam.fov,fov,boostCam>.12?9:4.8,dt);cam.updateProjectionMatrix();
    }
    let needsDraw=true;
    function resize(){
      const pixelBudget=document.body.classList.contains('touch')?1230000:2050000;
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.45,Math.sqrt(pixelBudget/(innerWidth*innerHeight))));
      renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
      needsDraw=true;
    }
    window.addEventListener('resize',resize);resize();syncView();cameraStep(.016,true);
    function frame(now){
      if(!pause.hidden&&!needsDraw){
        if(lastNow)audio.update(state,false);
        lastNow=0;requestAnimationFrame(frame);return;
      }
      needsDraw=false;
      const dt=lastNow?Math.min(.09,(now-lastNow)/1000):1/60;lastNow=now;
      const active=state.mode==='ride'&&pause.hidden&&!document.hidden;
      if(!document.hidden&&pause.hidden)state.time+=dt;
      if(active){
        sampleInput();accum+=dt;
        while(accum>=1/120){
          PeakWeather.climate(-state.z,state);
          descent.tick(1/120);
          pack.tick(1/120,state);
          accum-=1/120;
        }
        readyTurn=ease(readyTurn,0,6.2,dt);
      }
      syncView();
      const dusk=.5-.5*Math.cos(Math.PI*Math.max(0,-state.z)/1152);
      mountain.updateGround(state.z,origin,dusk,state.storm);Course.normal(state.x,state.z,orient);
      boarder.update(dt,view,orient);cameraStep(dt);
      snowcoat(state,origin);
      sky.update(cam.position,state.time,-state.z,dusk,state.storm);
      weather(state,active?dt:0,origin);
      const haze=state.storm*state.storm;
      if(Math.abs(haze-mist)>.018||(!haze&&mist)){mist=haze;glass.style.opacity=mist.toFixed(2);}
      sun.intensity=2-1.28*state.storm;sun.color.copy(sunlit).lerp(coldTone,state.storm);
      art.update(state,descent.coins,origin,state.mode==='ride');
      pack.render(active?dt:0,state,origin,state.mode==='ride',!active||document.body.classList.contains('quiet'));
      updateRewards();
      effects.update(active?dt:0,view,cam.position,cam.quaternion,dusk);audio.update(state,active);
      if(active)coach.update();
      renderer.render(scene,cam);requestAnimationFrame(frame);
    }
    sky.ready.then(()=>{ready=true;wait.disabled=false;});
    requestAnimationFrame(frame);
  }
})();

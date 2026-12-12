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
    const descent=Endless.create(ride,onAward),{run}=descent,art=CoinArt.create(T,scene,reduced);
    const pack=PeakPack.create(T,scene,cam,$('remark')),snowcoat=PeakCoat.create(T,scene,boarder);
    const view=Object.create(state);
    const coach=PeakCoach.create(ride),school=coach.training;
    const weather=PeakWeather.create(T,scene,cam,matchMedia('(pointer: coarse)').matches||reduced);
    let readyTurn=-2.22;
    const noonTone=0xffeacb,coldTone=new T.Color(0xc2dbff),sunlit=new T.Color(noonTone);
    const format=n=>n.toLocaleString('en-CA');
    const readout=$('points'),count=$('coinCount'),pops=$('rewards');
    const popups=[];
    function showBest(){
      $('best').hidden=!descent.best;
      $('best').textContent='Best  ·  '+format(descent.best)+' pts';
    }
    function clearRewards(){
      pops.replaceChildren();popups.length=0;
    }
    function floatScore(data){
      const coin=!!data.coin,el=document.createElement('div');
      el.className=coin?'coin-pop':'move-pop';
      const value=document.createElement('b');
      value.textContent='+'+data.points;
      if(!coin)el.append(data.label+' ');
      el.append(value);
      const lane=coin?'coin':'move';
      for(const old of popups)if(old.lane===lane){
        old.offset+=coin?1.02:1.26;
        if(old.offset>(coin?2.1:1.3))old.life=0;
      }
      popups.push({el,lane,time:state.time,life:coin?.51:1.27,offset:0});
      pops.append(el);
    }
    function updateRewards(){
      for(let j=popups.length-1;j>=0;j--){
        const p=popups[j],t=p.life?(state.time-p.time)/p.life:1;
        if(t>=1){p.el.remove();popups.splice(j,1);continue;}
        const travel=reduced?0:t*(p.lane==='coin'?1.48:.58);
        p.el.style.transform='translate(-50%,'+(-travel-p.offset)+'em) scale('+(reduced?1:1+.16*Math.sin(Math.min(1,t*3.6)*Math.PI))+')';
        p.el.style.opacity=1-Course.smooth(.57,1,t);
      }
    }
    showBest();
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
    let wipeCam=0,yaw=0,side=0,airCam=0,slopeCam=0,boostCam=0,ready=false,lastNow=0,accum=0,hudTime=0,toastUntil=0,boostUntil=0,pad=null,jumpPointer=null,grabPointer=null;
    const charge=$('charge').firstElementChild;
    const glass=$('stormGlass');let mist=0;
    const wait=$('start'),profile=$('profile').querySelector('canvas'),graph=profile.getContext('2d');
    const notification=$('trick'), title=notification.querySelector('strong'),detail=notification.querySelector('small');
    function notice(name,sub,secs){title.textContent=name;detail.textContent=sub;toastUntil=state.time+secs;}
    function powder(count,intensity){effects.burst(state.x,state.y+.33*origin+.05,state.z+origin,count,intensity,.90,-Math.sin(state.heading)*state.speed*.40,-Math.cos(state.heading)*state.speed*.40);}
    function onAward(data){
      readout.textContent=format(run.score);
      if(data.coin){
        count.textContent=format(run.count);
        art.collect(data.coin);audio.playCoin(data.note);
      }else{
        // The score is the caption. Don't repeat the move above the points.
        title.textContent=detail.textContent='';toastUntil=0;
        if(data.kind!=='boost')audio.playTrick(data.points>=300);
      }
      floatScore(data);
    }
    function onEvent(kind,data){
      if(kind==='release'){boostUntil=state.time+.68;audio.playRelease(data);}
      if(kind==='pop'){
        audio.playPop(state.popPower);powder(8+Math.round(8*state.popPower),.45+.25*state.popPower);
        if(!school.active){descent.takeoff();notice(data,'',.64);}
      }
      if(kind==='award')descent.award(data);
      if(kind==='trick'&&school.active){
        const combo=[state.airName,state.scoredGrab].filter(Boolean).join(' + ');
        notice(combo||data,'',1.05);
      }
      if(kind==='brush'&&state.speed>2.8){const strength=Course.smooth(2.8,23,state.speed);
        powder(Math.round(2+7*strength),.30+.39*strength);audio.playWhump(.11+.15*strength);}
      if(kind==='fall'){
        run.fallCount++;coach.result(null);powder(13,.84);audio.playWhump(.84);
        notice('','',0);clearRewards();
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
        coach.result(data);
        audio.playStomp(data.points>=230,data.pumped,data.impact);powder(Math.round(8+23*data.impact),.46+data.impact*.66);
        if(school.active||!data.points)notice(data.label,(data.pumped?'Landing boost  ·  ':'')+data.air.toFixed(1)+' s air',1.24);
      }

    }
    function start(training=false){
      if(!ready||state.mode!=='intro'||!$('guide').hidden)return;
      descent.reset(training);pack.reset();coach.reset(training);school.complete=false;
      clearRewards();
      $('runLabel').textContent=training?'Trick school':'Score';
      $('collection').hidden=training;
      count.textContent=readout.textContent='0';
      $('scoreboard').hidden=false;$('summit').hidden=false;
      if(training){practiceJump();}else ride.start();
      document.body.dataset.mode='ride';audio.resume();
      canvas.focus({preventScroll:true});hudTime=1;
    }
    function practiceJump(){
      clearInput();coach.practice();readyTurn=0;
      wipeCam=orbit.yaw=orbit.pitch=yaw=side=airCam=slopeCam=boostCam=boostUntil=toastUntil=accum=0;
      title.textContent=detail.textContent='';
      syncView();effects.clearTrail(view.x,view.y,view.z);cameraStep(.016,true);

    }
    function finishSchool(){
      school.complete=true;
      document.body.dataset.mode='finish';$('result').hidden=false;
      $('award').textContent='Trick school  /  6 of 6';$('resultTitle').textContent='Ready for Crown Ridge';
      $('finalPoints').textContent=format(school.score)+' pts';
      $('breakdown').textContent='All six drills landed in '+school.attempts+' jumps.';
      $('stats').replaceChildren();
      $('personal').textContent='Take your tricks to the slopes and follow the coins.';
      $('retry').textContent='Start riding';$('finishHome').textContent='Summit';
      clearInput();audio.playTrick(true);$('retry').focus({preventScroll:true});
    }
    function clearInput(){
      ride.clearMoves();
      keys.clear();pad=null;jumpPointer=null;grabPointer=null;orbit.active=false;
      Object.assign(input,{held:false,grab:false,side:0,tuck:false,brake:false});$('pad').firstElementChild.style.transform='';
    }
    function summit(){
      if(!ready)return;
      school.complete=false;guide(false);clearInput();ride.reset();descent.reset();clearRewards();
      $('scoreboard').hidden=$('summit').hidden=$('result').hidden=true;
      document.body.dataset.mode='intro';showBest();
      wipeCam=orbit.yaw=orbit.pitch=0;orbit.last=-10;yaw=side=airCam=slopeCam=boostCam=0;lastNow=accum=boostUntil=0;
      coach.reset(false);readyTurn=-2.22;
      toastUntil=0;title.textContent=detail.textContent='';syncView();effects.clearTrail(view.x,view.y,view.z);
      cameraStep(.016,true);wait.focus({preventScroll:true});
    }
    function restart(){
      const training=school.active;summit();start(training);
    }
    function guide(open){
      if(school.complete)return;
      $('guide').hidden=!open;document.body.classList.toggle('reading',open);$('help').setAttribute('aria-expanded',String(open));
      $('guideTitle').textContent=state.mode==='intro'?'Controls':'Paused';
      $('touch').inert=$('intro').inert=open;
      canvas.inert=open;
      clearInput();lastNow=accum=0;
      if(open){descent.save();coach.update(false);audio.update(state,false);$('close').focus({preventScroll:true});}
      else (state.mode==='ride'?canvas:wait).focus({preventScroll:true});
    }
    $('retry').onclick=()=>{summit();start();};
    $('finishHome').onclick=$('summit').onclick=summit;
    function sound(){
      audio.setEnabled(!audio.enabled);$('sound').setAttribute('aria-pressed',String(audio.enabled));
      if(state.mode==='ride'&&$('guide').hidden)canvas.focus({preventScroll:true});
    }
    $('help').onclick=()=>guide($('guide').hidden);$('close').onclick=()=>guide(false);$('sound').onclick=sound;$('restart').onclick=()=>{guide(false);restart();};
    const captions=$('captions');
    function toggleCaptions(){const hidden=document.body.classList.toggle('quiet');
      captions.setAttribute('aria-pressed',String(!hidden));captions.textContent=hidden?'Captions off':'Captions on';}
    captions.onclick=toggleCaptions;
    wait.onclick=()=>start();
    $('school').onclick=()=>start(true);
    function pressJump(){if(!school.active||state.phase==='air')ride.press();}
    function releaseJump(){
      const wasDown=input.held;input.held=false;
      if(wasDown&&(!school.active||state.phase==='air'))ride.jump();
    }
    const playKeys=['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','KeyZ','KeyX','KeyC','KeyF'];
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      if(school.complete){
        if(e.code==='Escape')summit();
        if(e.code==='KeyR'&&!e.repeat)restart();
        if(e.code==='Tab'){e.preventDefault();(document.activeElement===$('retry')?$('finishHome'):$('retry')).focus();}
        return;
      }
      if(e.code==='KeyH'&&!e.repeat){guide($('guide').hidden);return;}
      if(e.code==='Escape'){guide($('guide').hidden&&state.mode==='ride');return;}
      if(e.code==='KeyG'&&!e.repeat){coach.toggle();return;}
      if(e.code==='KeyV'&&!e.repeat){toggleCaptions();return;}
      if(e.code==='KeyM'&&!e.repeat){sound();return;}
      if(e.code==='KeyR'&&!e.repeat){guide(false);restart();return;}
      if(!playKeys.includes(e.code)||!$('guide').hidden)return;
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
      if(document.hidden&&state.mode==='ride'&&!school.complete)guide(true);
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
      if(school.active){input.side=0;input.brake=false;}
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
      const shoulder=intro?0:(-.86-airCam*.21-state.lean*.34-wipeCam*.63)*(1-(school.active?.74:.37)*portrait);
      side=snap?shoulder:ease(side,shoulder,5.3,dt);
      const a=yaw+orbit.yaw;
      const d=(intro?2.94+portrait*1.28:3.33+.14*portrait)+state.speed*.013+airCam*.35+boostCam*.18-focus*(.48+.009*state.speed)+wipeCam*.63;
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
      const compact=1-Course.smooth(540,835,innerHeight);
      const lead=intro?2.7:3.48+forward*.53, lookY=state.y+(intro?.54-(1.07+.65*compact)*portrait:.88-.23*portrait)+slopeCam-airCam*.19-.42*wipeCam-(reduced?0:state.landingPulse*.17);
      const framing=intro?-1.78+1.65*portrait:side*((1-portrait)*.21-portrait*(school.active?.98:.55)*lead/d);
      look.set(state.x-Math.sin(a)*lead+Math.cos(a)*framing,lookY-orbit.pitch*2,state.z-Math.cos(a)*lead-Math.sin(a)*framing);
      cam.lookAt(look);cam.rotateZ(reduced?0:state.lean*.062-bend*.008);
      const fov=51+(intro?0:reduced?6:1+10*Course.smooth(12,40,state.speed)+airCam*1.7+boostCam*4.4-focus*4.2);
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
      if((school.complete||!$('guide').hidden)&&!needsDraw){
        if(lastNow)audio.update(state,false);
        lastNow=0;requestAnimationFrame(frame);return;
      }
      needsDraw=false;
      const dt=lastNow?Math.min(.09,(now-lastNow)/1000):1/60;lastNow=now;
      const active=state.mode==='ride'&&!school.complete&&$('guide').hidden&&!document.hidden;
      const simDt=active&&school.active&&state.phase==='air'?dt*.48:dt;
      if(!document.hidden&&$('guide').hidden&&!school.complete)state.time+=simDt;
      if(active){
        sampleInput();accum+=simDt;
        while(accum>=1/120&&!school.complete){
          PeakWeather.climate(-state.z,state);
          descent.tick(1/120);
          if(!school.active)pack.tick(1/120,state);
          accum-=1/120;
        }
        readyTurn=ease(readyTurn,0,6.2,dt);
        if(school.active){
          const next=coach.step(dt);
          if(next==='repeat')practiceJump();
          if(next==='finish')finishSchool();
        }
      }
      syncView();
      const dusk=.5-.5*Math.cos(Math.PI*Math.max(0,-state.z)/1152);
      mountain.updateGround(state.z,origin,dusk,state.storm);Course.normal(state.x,state.z,orient);
      boarder.update(simDt,view,orient);cameraStep(dt);
      snowcoat(state,origin);
      sky.update(cam.position,state.time,-state.z,dusk,state.storm);
      weather(state,active?simDt:0,origin);
      const haze=state.storm*state.storm;
      if(Math.abs(haze-mist)>.018||(!haze&&mist)){mist=haze;glass.style.opacity=mist.toFixed(2);}
      sun.intensity=2-1.28*state.storm;sun.color.copy(sunlit).lerp(coldTone,state.storm);
      art.update(state,descent.coins,origin,state.mode==='ride'&&!school.active);
      pack.render(active?simDt:0,state,origin,state.mode==='ride'&&!school.active,!active||document.body.classList.contains('quiet'));
      updateRewards();
      effects.update(active?simDt:0,view,cam.position,cam.quaternion,dusk);audio.update(state,active&&!school.complete);
      coach.update(active&&!school.complete);
      const jumpLoad=state.crouch>.015;
      charge.classList.toggle('edge',!jumpLoad);
      charge.style.transform='scaleX('+(jumpLoad?state.crouch:state.edgeLoad)+')';
      if(toastUntil&&state.time>toastUntil){title.textContent=detail.textContent='';toastUntil=0;}
      if((hudTime+=dt)>.09){hudTime=0;$('sector').textContent=state.time<boostUntil?'Edge boost':Course.zone(-state.z).toUpperCase();$('speed').textContent=Math.round(state.speed*3.6);
        $('travel').textContent=$('dist').textContent=(-state.z<1000?Math.max(0,Math.round(-state.z))+' m':(-state.z/1000).toFixed(2)+' km');drawProfile();
        if(school.active)readout.textContent=Math.min(coach.count,school.index+Number(school.ok))+' / '+coach.count;
      }
      renderer.render(scene,cam);requestAnimationFrame(frame);
    }
    sky.ready.then(()=>{ready=true;wait.disabled=$('school').disabled=false;wait.textContent='Start riding';});
    drawProfile();requestAnimationFrame(frame);
  }
})();

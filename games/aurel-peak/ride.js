/* Fixed-step simulation. Forward points toward negative Z. All contacts use the drawn snow profile. */
(() => {
  const {height,clamp,smooth,lipCrossed,center}=Course, gravity=17.5;
  const damp=(a,b,k,dt)=>b+(a-b)*Math.exp(-k*dt);
  const tau=Math.PI*2,pumpWindow=.32,cueTime=.90;
  const wrapped=(v,period)=>v-period*Math.round(v/period);
  const durations={spin:.94,flip:1.10,cork:1.33};
  // Score at the animation's completion frame, never on a key press.
  const rewards={method:100,nose:150,spin:250,flip:300,cork:500,boost:50};
  const moveNames={method:'Method grab',nose:'Nose grab',spin:'Spin 360°',flip:'Backflip',cork:'Cork 720°',boost:'Landing boost'};
  function makeRide(contact,emit,clearance){
    const state={},input={side:0,tuck:false,brake:false,held:false,grab:false};
    const totals={},sequence=[];let airPoints=0,rotation=null,grip=0,lock=null,exitSide=0,contactUntil=-Infinity,buffer=0;
    let queued=null,arcSide=0,arcLength=0,releaseWait=0,absorbTimer=0,absorbKey=false;
    let bufferedMove='',bufferTime=0,tapGrab=0,checkAir=0;
    let startPitch=0,startSpin=0,startRoll=0,rollTime=0,rolls=0,beat=0;
    function title(parts){
      const spins=parts.filter(p=>p==='spin').length,flips=parts.filter(p=>p==='flip').length,corks=parts.length-spins-flips;
      return [spins?'Spin '+(spins*360)+'°':'',flips?(flips>1?flips+' flips':'Backflip'):'',corks?(corks>1?corks+' corks':'Cork 720°'):''].filter(Boolean).join(' + ');
    }
    function award(kind){
      const points=rewards[kind];
      airPoints+=points;
      totals.score+=points;
      emit('award',{kind,label:moveNames[kind],points});
    }
    function reset(){
      Object.assign(state,{mode:'intro',phase:'carve',x:0,z:0,y:height(0,0),groundY:height(0,0),heading:0,speed:0,vy:0,
        time:0,steer:0,lean:0,crouch:0,tucking:false,braking:false,brakeSlide:0,landingSquash:0,
        airTime:0,grabStyle:"method",scoredGrab:"",peakDrop:0,yaw:0,pitch:0,grabBlend:0,airPose:0,grabbed:false,bankSide:0,wallCarry:0,edgeLoad:0,releaseLoad:0,
        tumblePhase:0,tumblePitch:0,fallSide:1,fallProgress:0,fallLift:0,fallTurns:0,fallContact:0,tumbleRoll:0,tumbleSpin:0,recoverProgress:0,impact:0,landingPulse:0,airName:'',
        ice:0,storm:0,gust:0,maneuver:'',corkRoll:0,remaining:0,nextMove:'',airLeft:Infinity,touchdown:0,landingETA:Infinity,absorb:0,drivePulse:0,popPower:0,turnRate:0});
      Object.assign(totals,{jumps:0,bestAir:0,clean:0,score:0,runTime:0});
      Object.assign(input,{side:0,tuck:false,brake:false,held:false,grab:false});
      airPoints=0;rotation=null;grip=0;lock=null;exitSide=0;contactUntil=-Infinity;buffer=0;queued=null;sequence.length=0;
      arcSide=arcLength=releaseWait=absorbTimer=0;absorbKey=false;clearMoves();
    }
    function clearMoves(){
      bufferedMove=state.nextMove='';bufferTime=tapGrab=0;queued=null;
    }
    function start(){if(state.mode==='intro'){state.mode='ride';state.speed=14;}}
    function launch(vertical,lip){
      airPoints=0;state.popPower=state.crouch;
      state.airPose=state.absorb=state.touchdown=absorbTimer=arcSide=arcLength=state.edgeLoad=0;
      state.landingETA=Infinity;
      state.phase='air';state.bankSide=0;state.wallCarry=0;state.airTime=0;state.peakDrop=0;state.yaw=0;state.pitch=0;
      state.airName='';state.landedTrick='';state.scoredGrab='';state.grabStyle='method';state.grabbed=false;state.grabBlend=0;state.vy=vertical;state.y+=.04;
      state.crouch=0;rotation=null;grip=0;buffer=0;queued=null;sequence.length=0;totals.jumps++;
      state.maneuver='';state.remaining=state.corkRoll=checkAir=0;state.airLeft=Infinity;
      emit('pop',lip?lip.name:'Ollie');
      if(bufferedMove){const kind=bufferedMove;bufferedMove=state.nextMove='';bufferTime=0;trick(kind);}
    }
    function slopeAt(x,z,head){const dx=-Math.sin(head)*.55,dz=-Math.cos(head)*.55;
      return (height(x+dx,z+dz)-height(x-dx,z-dz))/1.1;}
    // Intersect a short ballistic prediction with the actual terrain. The
    // distance under the board alone cannot predict a sloping landing.
    function anticipateLanding(dt){
      const vx=-Math.sin(state.heading)*state.speed,vz=-Math.cos(state.heading)*state.speed;
      let eta=Infinity,prev=state.y-state.groundY;
      // Longer predictions drive hints only. The short landing calculation
      // below still evaluates every fixed tick on the exact terrain.
      if(state.airTime>=checkAir){
        checkAir=state.airTime+.055;state.airLeft=Infinity;
        let last=prev;
        for(let i=1;i<=28;i++){
          const t=i*.12;
          const h=state.y+(state.vy-gravity*.5*t)*t-height(state.x+vx*t,state.z+vz*t);
          if(h<=0){state.airLeft=t+.12*h/(last-h);break;}
          last=h;
        }
      }else state.airLeft=Math.max(0,state.airLeft-dt);
      if(state.airTime>.13 && prev>0){
        for(let i=1;i<=6;i++){
          const t=i*cueTime/6;
          const gap=state.y+(state.vy-gravity*.5*t)*t-height(state.x+vx*t,state.z+vz*t);
          if(gap<=0){eta=t+(cueTime/6)*gap/(prev-gap);break;}
          prev=gap;
        }
      }
      state.landingETA=eta;
      if(Number.isFinite(eta))state.airLeft=eta;
      state.touchdown=1-smooth(.03,.36,eta);
    }
    // Treat a fresh press in the gold window as a landing, even if both
    // edges of a short tap arrive between two simulation frames.
    function press(){
      if(input.held||state.phase==='tumble'||state.phase==='recover')return;
      input.held=true;
      absorbKey=state.phase==='air' && state.landingETA<=pumpWindow;
      if(absorbKey)absorbTimer=pumpWindow+.07;
    }
    function jump(){
      if(absorbKey){absorbKey=false;return;}
      if(state.mode!=='ride')return;
      if(state.phase==='carve'){
        const bank=Course.bankAt(state.x,-state.z);
        const sideHit=bank && bank.pressure>.25 && state.speed>8;
        const ramp=slopeAt(state.x,state.z,state.heading)*state.speed;
        const pop=4.85+6.6*state.crouch+1.5*state.releaseLoad;
        launch(sideHit?clamp(ramp,-3,6)+pop+bank.pressure*2.4:ramp+pop,sideHit?{name:'Bank transfer'}:null);
        if(sideHit){state.bankSide=bank.side;state.wallCarry=.81+.43*bank.pressure;}
      }
      else if(state.phase==='air'&&state.vy<0&&state.y-state.groundY<.8)buffer=.14;
    }
    function trick(kind){
      if(state.mode!=='ride'||(state.phase!=='air'&&state.phase!=='carve'))return;
      if(kind==='grab'){tapGrab=state.phase==='air'?.32:.46;return;}
      if(!durations[kind])return;
      if(state.phase==='carve'){
        // A slightly early key press or a move chosen while loading a jump
        // should start on takeoff, never on a later unrelated ramp.
        bufferedMove=state.nextMove=kind;bufferTime=input.held?1.25:.52;
        return;
      }
      if(rotation){
        if(rotation.t>.18&&state.airLeft-state.remaining>durations[kind]*.78){queued=state.nextMove=kind;}
        return;
      }
      rotation={kind,t:0,length:durations[kind],yaw:state.yaw,pitch:state.pitch,sign:input.side<0?-1:1};
      state.maneuver=kind;state.remaining=rotation.length;
      state.airName=title([...sequence,kind]);
      emit('trick',state.airName);
    }
    function tumble(strength,label){
      state.absorb=state.touchdown=state.drivePulse=state.releaseLoad=state.edgeLoad=arcSide=arcLength=absorbTimer=buffer=0;
      state.landingETA=Infinity;
      state.phase='tumble';state.impact=clamp(strength,.2,1.5);
      startPitch=wrapped(state.pitch,tau);startSpin=wrapped(state.yaw,tau);startRoll=state.corkRoll;
      state.tumblePhase=state.recoverProgress=state.fallProgress=state.fallLift=state.fallTurns=beat=0;
      state.tumblePitch=startPitch;state.tumbleSpin=startSpin;state.tumbleRoll=startRoll;
      state.fallSide=Math.sign(Math.abs(state.lean)>.12?state.lean:startSpin||Math.sin(-state.z*.41))||1;
      state.landingPulse=state.landingSquash=state.turnRate=state.brakeSlide=0;
      state.fallContact=1;
      rolls=state.impact>1.13?5:state.impact>.61?4:3;
      rollTime=.46*rolls+.12;
      state.speed=Math.max(9,state.speed*(.94-.10*state.impact));
      clearMoves();state.corkRoll=state.remaining=0;state.maneuver='';
      rotation=null;state.airName='';state.grabBlend=0;emit('fall',label);
    }
    function wipeout(dt){
      const p=state,side=p.fallSide;
      p.lean=damp(p.lean,0,8,dt);
      p.fallContact=damp(p.fallContact,0,11,dt);
      if(p.phase==='tumble'){
        p.tumblePhase+=dt;
        const t=p.tumblePhase,duration=rollTime+.60;
        const u=clamp((t-.10)/rollTime,0,1);
        p.fallProgress=clamp(t/duration,0,1);
        // A short snag, the rapid first impacts and a final laboured roll.
        // The diminishing bounce is tied to the same phase as each thud.
        const q=u+u*(1-u)*.36;
        const rotation=rolls*q,turn=rotation%1;
        const first=smooth(0,.34,u),slide=smooth(.77,1,u);
        const wobble=Math.sin(rotation*tau+.8)*Math.sin(Math.PI*u);
        p.fallTurns=rotation;
        p.tumblePitch=startPitch*(1-first)+tau*rotation;
        p.tumbleRoll=startRoll*(1-first)-side*(.31*first+.29*wobble+1.01*slide);
        p.tumbleSpin=startSpin*(1-first)+side*(.29*Math.sin(Math.PI*u)+.13*wobble);
        p.fallLift=4*turn*(1-turn)*(.10+.24*p.impact)*(1-.83*q);
        p.heading=damp(p.heading,side*(.08+.075*wobble)*(1-slide),3.25,dt);
        p.speed=damp(p.speed,slide?5.6:10,.86+slide*.60,dt);
        if(rotation>=beat+1){
          beat++;p.fallContact=1-.45*q;
          emit('thud',{beat,strength:p.fallContact,side:side*(beat%2?1:-1)});
        }
        if(t>=duration){p.phase='recover';p.tumblePitch=p.tumbleSpin=p.fallLift=0;}
      }else{
        p.recoverProgress=clamp(p.recoverProgress+dt/.88,0,1);
        const u=p.recoverProgress,up=smooth(.18,.77,u);
        p.tumbleRoll=side*(-1.32*(1-up)+.105*Math.sin((u-.69)*19)*Math.sin(Math.PI*u));
        p.tumblePitch=.16*Math.sin(Math.PI*u);
        p.heading=damp(p.heading,p.steer*.55*up,3,dt);
        p.speed=damp(p.speed,6+5*up,2,dt);
        if(u-dt/.88<.60&&u>=.60)emit('shake');
        if(u>=1){
          p.phase='carve';p.landingSquash=.56;
          p.tumblePitch=p.tumbleSpin=p.tumbleRoll=p.fallContact=p.fallProgress=0;
          p.pitch=p.yaw=p.crouch=0;
        }
      }
    }
    function land(){
      const slopeV=slopeAt(state.x,state.z,state.heading)*state.speed;
      const normalSpeed=Math.max(0,slopeV-state.vy)/Math.hypot(1,slopeV/Math.max(1,state.speed));
      const tilt=Math.hypot(wrapped(state.pitch,tau),state.corkRoll),twist=Math.abs(wrapped(state.yaw,Math.PI));
      state.y=state.groundY;state.vy=slopeV;totals.bestAir=Math.max(totals.bestAir,state.airTime);
      if(tilt>1.03||(twist>1.0&&normalSpeed>8.3)){
        tumble(.26+normalSpeed*.026+state.peakDrop*.025,tilt>1.03?'Caught the nose':'Caught an edge');return;
      }
      // Bent legs can absorb a slightly late turn. A caught edge above is
      // still a fall, regardless of the timing of the press.
      const braced=absorbTimer>0&&state.airTime>.36&&state.speed>7&&!input.brake;
      const sketch=tilt>(braced?.76:.51)||twist>(braced?.81:.58);
      const pumped=!sketch&&braced;
      state.phase='carve';state.landingSquash=clamp(.20+normalSpeed*.038+(pumped?.2:0),.28,1);
      state.landingPulse=state.landingSquash*(pumped?.56:1);
      state.touchdown=state.absorb=absorbTimer=state.airPose=0;state.landingETA=Infinity;
      state.drivePulse=pumped?1:0;
      state.speed=clamp(state.speed*(sketch?.89:1)+(sketch?0:.8),0,40);
      const completed=sequence;
      const style=[title(completed),state.grabbed?state.scoredGrab:''].filter(Boolean).join(' + ');
      if(pumped)award('boost');
      const points=sketch?0:airPoints;
      if(!sketch)totals.clean++;
      emit('land',{moves:completed.slice(),grab:state.grabbed?state.grabStyle:'',label:sketch?'Slid it out':style||(pumped?'Soft landing':'Clean landing'),air:state.airTime,points,pumped,impact:state.landingPulse});
      state.yaw=0;state.pitch=0;state.grabBlend=0;state.wallCarry=0;state.bankSide=0;rotation=null;
      clearMoves();state.corkRoll=state.remaining=0;state.maneuver='';
      if(buffer>0)jump();
    }
    function resolve(o){
      if(!o){if(-state.z>contactUntil)lock=null;return;}
      const dx=state.x-o.x,dz=state.z-o.z,d=Math.hypot(dx,dz);
      const nx=d>.001?dx/d:1,nz=d>.001?dz/d:0,fx=-Math.sin(state.heading),fz=-Math.cos(state.heading);
      const into=Math.max(0,-fx*nx-fz*nz),speed=state.speed,r=o.r+.43;
      const width=Math.sqrt(Math.max(0,r*r-dz*dz));
      const range=clearance?clearance(state.x,state.z,state.y,o):{left:o.x-width,right:o.x+width};
      const s=-state.z,centre=center(s),costL=state.x-range.left,costR=range.right-state.x;
      // Along the outer shoulder the board is already being guided parallel to
      // the course. Keep that carve when the guidance brings it against scenery.
      const margin=state.x-centre;
      const ridingRim=Math.abs(margin)>37&&margin*input.side>=0;
      const sameCluster=s<=contactUntil,glance=into<.76||ridingRim;
      if(!sameCluster||lock!==o){
        if(Math.abs(costL-costR)>.45)exitSide=costL<costR?-1:1;
        else if(Math.abs(state.x-centre)>37)exitSide=Math.sign(centre-state.x);
        else exitSide=Math.abs(fx)>.06?Math.sign(fx):dx<0?-1:1;
      }
      state.x=exitSide<0?range.left-.014:range.right+.014;
      const aimed=-exitSide*(ridingRim?.28:glance?.37:.70);
      if(exitSide*state.heading>exitSide*aimed)state.heading=aimed;
      state.groundY=height(state.x,state.z);
      if(state.phase!=='air')state.y=state.groundY;
      lock=o;contactUntil=Math.max(contactUntil,-o.z+r+.60);
      arcLength=state.releaseLoad=state.drivePulse=0;
      if(sameCluster)return;
      if(!glance&&speed*into>20&&state.phase==='carve'){tumble(.45+speed*.013,'Shoulder roll');}
      else{state.speed*=glance?.973:.83;emit('brush',o.kind==='fir'?'Powder brush':'Rock skim');}
    }
    function carve(dt,edge){
      const speed=state.speed,steer=state.steer;
      const bite=smooth(2,14,speed)*(1-.85*state.brakeSlide);
      const reversing=state.heading*steer<0;
      const rate=(4.6-.82*smooth(12,38,speed)+(reversing?.8:0)+(input.brake?.75:0))*(1-.53*state.ice);
      const old=state.heading;
      state.heading=damp(old,steer*(.99-.06*smooth(22,38,speed)+.06*state.brakeSlide)*(1-.19*state.ice),rate,dt);
      state.turnRate=damp(state.turnRate,(state.heading-old)/dt,12,dt);
      const load=Math.abs(steer)*bite*(.74+.26*smooth(0,1.65,Math.abs(state.turnRate)));
      state.edgeLoad=damp(state.edgeLoad,load,6.7,dt);
      state.lean=damp(state.lean,-steer*(.53+.11*state.edgeLoad)*smooth(.3,12,speed),10.6,dt);
      // Only a sustained, weighted turn stores energy. Release into neutral
      // or cross to the other edge to extend the knees and carry speed out.
      if(input.brake || edge>.1 || speed<9){arcSide=arcLength=0;return;}
      if(arcSide && input.side*arcSide<.15){
        if(releaseWait<=0 && arcLength>2.8 && state.edgeLoad>.32){
          state.releaseLoad=clamp(.25+.7*state.edgeLoad+.22*smooth(3,10,arcLength),0,1);
          releaseWait=.48;
          emit('release',state.releaseLoad);
        }
        arcSide=arcLength=0;
      }
      if(Math.abs(input.side)>.36 && steer*input.side<0){
        arcSide=Math.sign(input.side);
        arcLength+=speed*Math.abs(steer)*dt;
      }
    }
    function tick(dt){
      if(state.mode!=='ride')return;
      totals.runTime+=dt;
      if(bufferedMove&&(bufferTime-=dt)<=0)bufferedMove=state.nextMove='';
      tapGrab=Math.max(0,tapGrab-dt);
      buffer=Math.max(0,buffer-dt);
      releaseWait=Math.max(0,releaseWait-dt);
      absorbTimer=Math.max(0,absorbTimer-dt);
      state.drivePulse=damp(state.drivePulse,0,input.brake?22:5.55,dt);
      state.releaseLoad=damp(state.releaseLoad,0,input.brake?22:6.4,dt);
      state.landingPulse=damp(state.landingPulse,0,7,dt);
      state.landingSquash=damp(state.landingSquash,0,6.5,dt);
      const oldS=-state.z,oldY=state.y;
      const margin=state.x-center(oldS);
      const onIce=state.phase==='carve'&&Course.surface?Course.surface(state.x,oldS):0;
      state.ice=damp(state.ice,onIce,8,dt);
      const side=Math.sign(margin),offset=Math.abs(margin);
      const edge=smooth(36,52,offset);
      const parallel=Math.atan(-Course.centerSlope(oldS));
      const back=side*(.16+.48*smooth(50,64,offset));
      const limit=parallel+back;
      const bank=state.phase==='carve'?Course.bankAt(state.x,oldS):null;
      const wallTurn=bank?bank.side*bank.pressure*(1-Math.abs(input.side)*.79):0;
      const requested=clamp(-input.side+wallTurn,-1,1);
      const target=requested+side*Math.max(0,side*(limit/.98-requested))*edge;
      state.steer=damp(state.steer,target,state.phase==='air'?8:11.7,dt);
      state.tucking=input.tuck;state.braking=input.brake;
      if(state.phase==='carve'){
        state.crouch=damp(state.crouch,input.held&&!absorbKey?1:0,input.held?5.4:12,dt);
        state.brakeSlide=damp(state.brakeSlide,input.brake?1:0,8,dt);
        carve(dt,edge);
        const slope=slopeAt(state.x,state.z,state.heading);
        const gravityDrive=3.4+clamp(-slope,-1.4,1.2)*13+(input.tuck?4.8:0)+1.85*state.ice;
        const rollingStart=input.brake?0:1-smooth(7,14,state.speed);
        const push=input.brake?0:state.releaseLoad*10+state.drivePulse*17;
        const drive=gravityDrive+Math.max(0,6-gravityDrive)*rollingStart+push;
        state.speed=clamp(state.speed+(drive-.0077*state.speed**2-Math.abs(state.steer)*1.5-(input.brake?20-5*state.ice:0))*dt,0,40);
      }else if(state.phase==='air'){
        state.airTime+=dt;
        state.turnRate=damp(state.turnRate,0,8,dt);
        state.absorb=damp(state.absorb,absorbTimer>0?1:0,21,dt);
        state.lean=damp(state.lean,0,5,dt);
        const returnLine=state.bankSide*state.wallCarry*.72*(1-Math.abs(input.side));
        state.heading=damp(state.heading,state.steer*.53+returnLine,state.bankSide?2.9:1.0,dt);
        state.wallCarry=Math.max(0,state.wallCarry-dt*.40);
        const reaching=input.grab||tapGrab>0;
        state.grabBlend=damp(state.grabBlend,reaching?1:0,reaching?9:13,dt);
        if(reaching){
          if(grip===0&&!state.grabbed)state.grabStyle=input.tuck?'nose':'method';
          grip+=dt;
          if(grip>=.19&&!state.grabbed){
            state.grabbed=true;state.scoredGrab=moveNames[state.grabStyle];
            award(state.grabStyle);
          }
        }else grip=0;
        if(rotation){const r=rotation;r.t+=dt;const t=clamp(r.t/r.length,0,1);
          const a=tau*smooth(0,1,t);
          state.remaining=Math.max(0,r.length-r.t);
          if(r.kind==='spin')state.yaw=r.yaw+r.sign*a;
          else if(r.kind==='flip')state.pitch=r.pitch+a;
          else {
            // Off-axis double spin, dipping under the first arc.
            state.yaw=r.yaw+r.sign*2*a;
            state.pitch=r.pitch+.82*Math.sin(a);
            state.corkRoll=r.sign*1.31*Math.sin(a*.5);
          }
          if(t>=1){
            award(r.kind);sequence.push(r.kind);rotation=null;state.maneuver=state.nextMove='';state.corkRoll=0;
            if(queued){const next=queued;queued=null;trick(next);}
          }
        }
        state.vy-=gravity*dt;state.y+=state.vy*dt;
      }else wipeout(dt);
      // Carry momentum along the curved rim during a jump or recovery as well.
      if(edge>0&&side*(limit-state.heading)>0){
        state.heading=damp(state.heading,limit,3.7*edge,dt);
      }
      // Crosswinds displace the rider, with a gentler effect on a loaded edge.
      const drift=state.gust*4.35*(1-edge)*smooth(5,17,state.speed)*(state.phase==='air'?1.22:1-.45*state.edgeLoad);
      state.x+=(drift-Math.sin(state.heading)*state.speed)*dt;state.z-=Math.cos(state.heading)*state.speed*dt;
      state.groundY=height(state.x,state.z);
      if(state.phase==='air'){
        state.peakDrop=Math.max(state.peakDrop,state.y-state.groundY);
        const extension=state.vy<0?clamp(-state.vy*.23,1.1,4.5):1.1;
        state.airPose=smooth(0,.22,state.airTime)*smooth(.05,extension,state.y-state.groundY);
        anticipateLanding(dt);
        if(state.y<=state.groundY&&state.airTime>.045)land();
      }else{
        state.y=state.groundY;state.vy=(state.y-oldY)/dt;
        const lip=lipCrossed(oldS,-state.z,state.x);
        if(state.phase==='carve'&&lip&&state.speed>11&&!input.brake){
          const ascent=slopeAt(state.x,-lip.s+1.2,state.heading)*state.speed;
          launch(Math.max(1.8,ascent)+3.3+state.crouch*4.6,lip);
        }
      }
      resolve(contact(state.x,state.z,state.y));
    }
    reset();return {state,input,totals,tick,press,jump,trick,start,reset,clearMoves};
  }
  globalThis.Ride={create:makeRide,pumpWindow,cueTime,durations,rewards,moveNames};
})();

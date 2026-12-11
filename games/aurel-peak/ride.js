/* Fixed-step simulation. Forward points toward negative Z. All contacts use the drawn snow profile. */
(() => {
  const {height,clamp,smooth,lipCrossed,center}=Course, gravity=17.5;
  const damp=(a,b,k,dt)=>b+(a-b)*Math.exp(-k*dt);
  const tau=Math.PI*2;
  const wrapped=(v,period)=>v-period*Math.round(v/period);
  function makeRide(contact,emit,clearance){
    const state={},input={side:0,tuck:false,brake:false,held:false,grab:false};
    const totals={},sequence=[];let rotation=null,grip=0,lock=null,exitSide=0,contactUntil=-Infinity,buffer=0;
    let queued=null;
    function title(parts){
      const spins=parts.filter(p=>p==='spin').length,flips=parts.length-spins;
      return [spins?'Spin '+(spins*360)+'°':'',flips?(flips>1?flips+' flips':'Backflip'):''].filter(Boolean).join(' + ');
    }
    function reset(){
      Object.assign(state,{mode:'intro',phase:'carve',x:0,z:0,y:height(0,0),groundY:height(0,0),heading:0,speed:0,vy:0,
        time:0,steer:0,lean:0,crouch:0,tucking:false,braking:false,brakeSlide:0,landingSquash:0,
        airTime:0,grabStyle:"method",scoredGrab:"",peakDrop:0,yaw:0,pitch:0,grabBlend:0,airPose:0,grabbed:false,bankSide:0,wallCarry:0,edgeLoad:0,releaseLoad:0,
        tumblePhase:0,tumblePitch:0,tumbleRoll:0,tumbleSpin:0,recoverProgress:0,impact:0,landingPulse:0,airName:''});
      Object.assign(totals,{jumps:0,bestAir:0,clean:0,score:0,runTime:0});
      Object.assign(input,{side:0,tuck:false,brake:false,held:false,grab:false});
      rotation=null;grip=0;lock=null;exitSide=0;contactUntil=-Infinity;buffer=0;queued=null;sequence.length=0;
    }
    function start(){if(state.mode==='intro'){state.mode='ride';state.speed=14;}}
    function launch(vertical,lip){
      state.phase='air';state.bankSide=0;state.wallCarry=0;state.airTime=0;state.peakDrop=0;state.yaw=0;state.pitch=0;
      state.airName='';state.landedTrick='';state.scoredGrab='';state.grabStyle='method';state.grabbed=false;state.grabBlend=0;state.vy=vertical;state.y+=.04;
      state.crouch=0;rotation=null;grip=0;buffer=0;queued=null;sequence.length=0;totals.jumps++;
      emit('pop',lip?lip.name:'Ollie');
    }
    function slopeAt(x,z,head){const dx=-Math.sin(head)*.55,dz=-Math.cos(head)*.55;
      return (height(x+dx,z+dz)-height(x-dx,z-dz))/1.1;}
    function jump(){
      if(state.mode!=='ride')return;
      if(state.phase==='carve'){
        const bank=Course.bankAt(state.x,-state.z);
        const sideHit=bank && bank.pressure>.25 && state.speed>8;
        const ramp=slopeAt(state.x,state.z,state.heading)*state.speed;
        const pop=5.0+6.1*state.crouch;
        launch(sideHit?clamp(ramp,-3,6)+pop+bank.pressure*2.4:ramp+pop,sideHit?{name:'Bank transfer'}:null);
        if(sideHit){state.bankSide=bank.side;state.wallCarry=.81+.43*bank.pressure;}
      }
      else if(state.phase==='air'&&state.vy<0&&state.y-state.groundY<.8)buffer=.14;
    }
    function trick(kind){
      if(state.phase!=='air'||state.mode!=='ride')return;
      // Accept a second trick during the last quarter of the first rotation.
      if(rotation){if(rotation.t>rotation.length*.75)queued=kind;return;}
      rotation={kind,t:0,length:kind==='spin'?1.03:1.23,from:kind==='spin'?state.yaw:state.pitch,sign:kind==='spin'&&input.side<0?-1:1};
      state.airName=title([...sequence,kind]);
      emit('trick',state.airName);
    }
    function tumble(strength,label){
      state.phase='tumble';state.impact=clamp(strength,.2,1.5);
      state.tumblePhase=0;state.tumblePitch=wrapped(state.pitch,tau);state.tumbleRoll=0;state.tumbleSpin=wrapped(state.yaw,tau);
      state.speed=Math.max(8,state.speed*(.90-.17*state.impact));
      rotation=null;state.airName='';state.grabBlend=0;emit('fall',label);
    }
    function land(){
      const slopeV=slopeAt(state.x,state.z,state.heading)*state.speed;
      const normalSpeed=Math.max(0,slopeV-state.vy)/Math.hypot(1,slopeV/Math.max(1,state.speed));
      const tilt=Math.abs(wrapped(state.pitch,tau)),twist=Math.abs(wrapped(state.yaw,Math.PI));
      state.y=state.groundY;state.vy=slopeV;totals.bestAir=Math.max(totals.bestAir,state.airTime);
      if(tilt>1.03||(twist>1.0&&normalSpeed>8.3)){
        tumble(.26+normalSpeed*.026+state.peakDrop*.025,tilt>1.03?'Caught the nose':'Caught an edge');return;
      }
      const sketch=tilt>.51||twist>.58;state.phase='carve';state.landingSquash=clamp(.26+normalSpeed*.034,.32,1);
      state.landingPulse=state.landingSquash;state.speed=clamp(state.speed*(sketch?.89:1)+(sketch?0:1.45),5,40);
      const completed=rotation&&rotation.t/rotation.length>.83?[...sequence,rotation.kind]:sequence;
      const style=[title(completed),state.grabbed?state.scoredGrab:''].filter(Boolean).join(' + ');
      const variety=(completed.includes('spin')&&completed.includes('flip'))?150:0;
      const points=sketch?0:Math.round((state.airTime*45+completed.length*230+variety+(state.grabbed?140:0))/5)*5;
      totals.score+=points;if(!sketch)totals.clean++;
      emit('land',{label:sketch?'Slid it out':style||'Clean landing',air:state.airTime,points});
      state.yaw=0;state.pitch=0;state.grabBlend=0;state.wallCarry=0;state.bankSide=0;rotation=null;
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
      if(sameCluster)return;
      if(!glance&&speed*into>20&&state.phase==='carve'){tumble(.45+speed*.013,'Shoulder roll');}
      else{state.speed*=glance?.973:.83;emit('brush',o.kind==='fir'?'Powder brush':'Rock skim');}
    }
    function tick(dt){
      if(state.mode!=='ride')return;
      totals.runTime+=dt;buffer=Math.max(0,buffer-dt);
      state.landingPulse=damp(state.landingPulse,0,7,dt);
      state.landingSquash=damp(state.landingSquash,0,6.5,dt);
      const oldS=-state.z,oldY=state.y;
      const margin=state.x-center(oldS);
      const side=Math.sign(margin),offset=Math.abs(margin);
      const edge=smooth(36,52,offset);
      const parallel=Math.atan(-Course.centerSlope(oldS));
      const back=side*(.16+.48*smooth(50,64,offset));
      const limit=parallel+back;
      const bank=state.phase==='carve'?Course.bankAt(state.x,oldS):null;
      const wallTurn=bank?bank.side*bank.pressure*(1-Math.abs(input.side)*.79):0;
      const requested=clamp(-input.side+wallTurn,-1,1);
      const target=requested+side*Math.max(0,side*(limit/.98-requested))*edge;
      state.steer=damp(state.steer,target,8,dt);
      state.tucking=input.tuck;state.braking=input.brake;
      if(state.phase==='carve'){
        state.crouch=damp(state.crouch,input.held?1:0,input.held?5:12,dt);
        state.brakeSlide=damp(state.brakeSlide,input.brake?1:0,8,dt);
        const previousEdge=state.lean;
        state.heading=damp(state.heading,state.steer*.98,3.45,dt);
        state.edgeLoad=damp(state.edgeLoad,Math.abs(state.steer)*clamp(state.speed/20,0,1),4.3,dt);
        state.releaseLoad=damp(state.releaseLoad,Math.max(0,Math.abs(previousEdge)*1.6-Math.abs(state.steer)),9,dt);
        state.lean=damp(state.lean,-state.steer*.62*smooth(.3,12,state.speed),7,dt);
        const slope=slopeAt(state.x,state.z,state.heading);
        const gravityDrive=3.4+clamp(-slope,-1.4,1.2)*13+(input.tuck?4.8:0);
        const rollingStart=input.brake?0:1-smooth(7,14,state.speed);
        const drive=gravityDrive+Math.max(0,6-gravityDrive)*rollingStart;
        state.speed=clamp(state.speed+(drive-.0077*state.speed**2-Math.abs(state.steer)*1.5-(input.brake?20:0))*dt,0,40);
      }else if(state.phase==='air'){
        state.airTime+=dt;
        const returnLine=state.bankSide*state.wallCarry*.72*(1-Math.abs(input.side));
        state.heading=damp(state.heading,state.steer*.53+returnLine,state.bankSide?2.9:1.0,dt);
        state.wallCarry=Math.max(0,state.wallCarry-dt*.40);
        state.grabBlend=damp(state.grabBlend,input.grab?1:0,input.grab?9:13,dt);
        if(input.grab){
          if(grip===0)state.grabStyle=input.tuck?'nose':'method';
          grip+=dt;
          if(grip>=.19){
            const name=state.grabStyle==='nose'?'Nose grab':'Method grab';
            if(state.scoredGrab!==name){state.grabbed=true;state.scoredGrab=name;emit('trick',name);}
          }
        }else grip=0;
        if(rotation){const r=rotation;r.t+=dt;const t=clamp(r.t/r.length,0,1);
          const angle=r.from+r.sign*tau*smooth(0,1,t);
          if(r.kind==='spin')state.yaw=angle;else state.pitch=angle;
          if(t>=1){
            sequence.push(r.kind);rotation=null;
            if(queued){const next=queued;queued=null;trick(next);}
          }
        }
        state.vy-=gravity*dt;state.y+=state.vy*dt;
      }else{
        state.heading=damp(state.heading,state.steer*.38,2.2,dt);state.lean=damp(state.lean,0,6,dt);
        if(state.phase==='tumble'){
          state.tumblePhase+=dt;state.tumblePitch-=(4.4+state.impact*3.3)*dt;state.tumbleRoll+=2.0*dt;
          state.speed=damp(state.speed,10,1.0,dt);
          if(state.tumblePhase>.36+state.impact*.67){state.phase='recover';state.recoverProgress=0;state.tumblePitch=wrapped(state.tumblePitch,tau);}
        }else{
          state.recoverProgress+=dt/.37;state.tumblePitch=damp(state.tumblePitch,0,10,dt);state.tumbleRoll=damp(state.tumbleRoll,0,10,dt);
          if(state.recoverProgress>=1){state.phase='carve';state.landingSquash=.65;}
        }
      }
      // Carry momentum along the curved rim during a jump or recovery as well.
      if(edge>0&&side*(limit-state.heading)>0){
        state.heading=damp(state.heading,limit,3.7*edge,dt);
      }
      state.x-=Math.sin(state.heading)*state.speed*dt;state.z-=Math.cos(state.heading)*state.speed*dt;
      state.groundY=height(state.x,state.z);
      if(state.phase==='air'){
        state.peakDrop=Math.max(state.peakDrop,state.y-state.groundY);
        const extension=state.vy<0?clamp(-state.vy*.23,1.1,4.5):1.1;
        state.airPose=smooth(0,.22,state.airTime)*smooth(.05,extension,state.y-state.groundY);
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
    reset();return {state,input,totals,tick,jump,trick,start,reset};
  }
  globalThis.Ride={create:makeRide};
})();

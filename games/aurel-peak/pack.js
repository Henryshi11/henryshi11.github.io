/* The piste has through traffic, with independent lines, speeds and jumps.
   Relative distance is used for passing, never as an engine speed target. */
(() => {
  'use strict';
  const {clamp,smooth,line,height}=Course;
  const names=['Juno','Kit','Pip','Sunny','Finn','Rio'];
  const colors=['#00bcaf','#7664ff','#ed4565','#ffb018','#008de9','#95ce30'];
  const banter=['Saving your legs?','Keep up!','Nice view back there?','Did you hit snooze?','Wrong wax?','See you at the lodge!','Want a tow?','Still warming up?','Less posing, more speed!','Taking the scenic route?','I thought you were fast!','Catch me if you can!'];
  const initial=[-21,14,49,-58,91,-95];
  const speeds=[30.4,17,23.5,33,19.2,35.5];
  const lanes=[-1,1,-1,1,1,-1];
  function create(T,scene,cam,bubble){
    const people=names.map((name,i)=>({name,i,avatar:PeakSkier.create(T,scene,i),pose:{},normal:new T.Vector3()}));
    const spot=new T.Vector3(),label=bubble.querySelector('b'),quip=bubble.querySelector('span');
    let clock=0,speaker=null,last=-20,phrase=-1,elapsed=0,serial=0;
    let width=0,heightPx=0,viewport='';
    function arrange(p,at,fast,first){
      const i=p.i,lane=first?lanes[i]:((i+serial)%2?1:-1);
      const base=first?speeds[i]:(fast?33+(i%3)*2:18+(i%3)*2.7);
      const x=line(at)+lane*(2.6+.37*(i%3));
      Object.assign(p,{s:at,x,y:height(x,-at),v:base,base,vx:0,vy:0,
        lane,flight:0,airborne:false,squash:0,head:0,lean:0,
        armed:fast,pending:0,avoid:0,fade:0,phase:i*2.41+serial*.74,
        wave:-10,nearSide:lane,lastPass:-20});
      p.avatar.root.visible=false;
      if(speaker===p)speaker=null;
    }
    function reset(){
      speaker=null;elapsed=clock=serial=0;last=-20;bubble.hidden=true;
      for(const p of people)arrange(p,initial[p.i],initial[p.i]<0,true);
    }
    function step(dt,rider){
      clock+=dt;
      const at=-rider.z;
      for(const p of people){
        const delta=p.s-at;
        if(delta< -84-p.i*5||delta>155+p.i*7){
          serial++;
          // Recycle out of sight, keeping both easy and fast lines in play
          // even if the player has braked for a long time.
          const fast=speeds[p.i]>=29;
          arrange(p,at+(fast?-29-5*p.i:110+7*p.i),fast,false);
          continue;
        }
        const q=p.s,theta=p.phase+q*(.049+.003*p.i);
        const bias=p.lane*(2.75+.22*(p.i%3));
        const want=line(q+8)+bias+1.03*Math.sin(theta)+.44*Math.sin(.48*theta+1);
        const side=p.x-rider.x;
        if(Math.abs(delta)>12||Math.abs(side)>2.55)p.nearSide=Math.sign(side)||p.lane;
        let aim=want;
        // Commit to one passing side. A rider who changes direction at the
        // last instant never gets knocked down or has a coin taken away.
        if(Math.abs(delta)<15){
          const edge=2.1+.38*Math.cos(theta);
          const steer=1-smooth(5,15,Math.abs(delta));
          const open=(aim-rider.x)*p.nearSide;
          aim+=p.nearSide*steer*Math.max(0,edge-open);
        }
        for(const other of people){
          if(other.i>=p.i)break;
          if(Math.abs(other.s-q)>8)continue;
          const d=aim-other.x;
          if(Math.abs(d)<1.85)aim+=Math.sign(p.x-other.x||p.lane)*(1.85-Math.abs(d))*(1-smooth(2,8,Math.abs(other.s-q)));
        }
        aim=clamp(aim,line(q+8)-5.18,line(q+8)+5.18);
        const desired=clamp((aim-p.x)*3.55,-10,10);
        const rate=p.airborne?2.4:7.8;
        const ax=clamp((desired-p.vx)*rate,-23,23);
        p.vx+=ax*dt;
        p.x+=p.vx*dt;
        const was=q,pace=p.base+2.15*Math.sin(clock*.63+p.phase)+1.35*Math.sin(theta*.55);
        p.v+=(pace-p.v)*(p.airborne?.13:1.1)*dt;
        p.s+=Math.sqrt(Math.max(36,p.v*p.v-p.vx*p.vx))*dt;
        p.head=-Math.asin(clamp(p.vx/p.v,-.8,.8));
        p.lean+=(clamp(ax*.026,-.50,.50)-p.lean)*dt*6;
        const h=height(p.x,-p.s);
        p.squash*=Math.exp(-dt*6.3);
        if(!p.airborne){
          p.y=h;
          const lip=Course.lipCrossed(was,p.s,p.x);
          if(lip){
            const grade=height(p.x,-lip.s+1)-height(p.x,-lip.s+2);
            p.airborne=true;p.flight=0;
            p.vy=clamp(grade*p.v+3.4,3.7,10);
          }
        }else{
          p.flight+=dt;p.vy-=17.5*dt;p.y+=p.vy*dt;
          if(p.y<=h){p.airborne=false;p.y=h;p.squash=1;}
        }
        // Hysteresis prevents a side-by-side wobble from counting as a pass.
        const lead=p.s-at;
        if(lead< -3.2){p.armed=true;p.pending=0;}
        else if(lead>1.15&&p.armed){
          p.armed=false;
          if(Math.abs(p.x-rider.x)<9.5&&clock-last>8&&clock-p.lastPass>16)p.pending=clock+2.15;
        }
        if(lead<0||lead>29||clock>p.pending)p.pending=0;
      }
    }
    function render(dt,rider,origin,visible,muted){
      if(!visible){for(const p of people)p.avatar.root.visible=false;bubble.hidden=true;return;}
      if(speaker&&clock-last>2.15)speaker=null;
      cam.updateMatrixWorld();
      for(const p of people){
        const delta=p.s+rider.z,root=p.avatar.root;
        root.visible=delta> -5.8&&delta<133;
        if(!root.visible)continue;
        const z=origin-p.s,h=height(p.x,-p.s);
        const y=p.y+origin*.33,front=p.y-h;
        Course.normal(p.x,-p.s,p.normal);
        const pose=p.pose;
        const air=p.airborne?smooth(0,.26,p.flight)*smooth(0,3,front):0;
        p.normal.lerp(spot.set(0,1,0),air).normalize();
        if(!muted&&p.pending&&clock-last>8&&delta>2.7&&Math.abs(front-rider.y+rider.groundY)<4){
          spot.set(p.x,y+1.76,z).project(cam);
          if(Math.abs(spot.x)<.85&&Math.abs(spot.y)<.66&&spot.z<1&&spot.z>0){
            p.lastPass=p.wave=last=clock;p.pending=0;speaker=p;p.waveSide=p.nearSide;
            phrase=(phrase+1+Math.floor(Math.random()*(banter.length-1)))%banter.length;
            label.textContent=p.name;quip.textContent=banter[phrase];width=0;
            bubble.style.setProperty('--jacket',colors[p.i]);
          }
        }
        const age=clock-p.wave;
        Object.assign(pose,{x:p.x,y,z,groundY:h+origin*.33,heading:p.head,speed:p.v,time:clock+p.phase,
          lean:p.lean,tuck:smooth(18,35,p.v)*(.69+.3*Math.sin(p.phase+clock*1.58)),air,
          landing:p.squash,wave:smooth(0,.21,age)*(1-smooth(.67,1.17,age)),side:age<1.17?p.waveSide:p.nearSide});
        p.avatar.update(dt,pose,p.normal);
      }
      if(!speaker||muted){if(!bubble.hidden)bubble.hidden=true;return;}
      const a=clock-last,p=speaker.pose;
      spot.set(p.x,p.y+1.76,p.z).project(cam);
      if(!speaker.avatar.root.visible||Math.abs(spot.x)>.97||spot.z>1||spot.z<0||spot.y<-.48||spot.y>.64||speaker.s+rider.z<0){bubble.hidden=true;return;}
      const x=(spot.x*.5+.5)*innerWidth,top=(.5-spot.y*.5)*innerHeight;
      if(bubble.hidden)bubble.hidden=false;
      if(!width||viewport!==innerWidth+'x'+innerHeight){
        width=bubble.offsetWidth;heightPx=bubble.offsetHeight;viewport=innerWidth+'x'+innerHeight;
      }
      const w=width,h=heightPx;
      const left=clamp(x-w*(.5-.27*clamp(spot.x*7,-1,1)),9,innerWidth-w-9);
      const y=top-h-12;
      if(y<52||Math.abs(x-left-w*.5)>w*.5){bubble.hidden=true;return;}
      bubble.style.setProperty('--tip',clamp(x-left,14,w-14)+'px');
      bubble.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(y)+'px,0)';
      bubble.style.opacity=String(smooth(0,.105,a)*(1-smooth(1.81,2.15,a)));
    }
    function tick(dt,rider){
      elapsed+=dt;
      if(elapsed>=1/60-1e-8){step(elapsed,rider);elapsed=0;}
    }
    reset();return {people,tick,render,reset};
  }
  globalThis.PeakPack={create};
})();

/* Coins stay in absolute mountain coordinates. The render origin may change
   during a jump, but each coin can still be collected only once. */
(() => {
  'use strict';
  const {line,span,section,height,clamp}=Course;
  const value=10,key='aurel-peak.endless.best.v1';
  function load(){
    try{
      const n=Number(localStorage.getItem(key));
      if(Number.isSafeInteger(n)&&n>=0)return n;
    }catch{}
    return 0;
  }
  function create(ride,onAward){
    const {state:s}=ride,coins=[],run={};
    let best=load(),saved=best,index=0,practice=false,previous=-Infinity;
    function save(){
      if(best<=saved)return;
      try{
        best=Math.max(best,load());
        localStorage.setItem(key,String(best));saved=best;
      }catch{} // Private windows can still keep a session record.
    }
    function ground(at){
      const x=line(at);
      coins.push({s:at,x,y:height(x,-at)+1.06,taken:false});
    }
    function extend(){
      const lips=section(index).jumps;
      for(let k=0;k<lips.length;k++){
        const lip=lips[k],next=lips[k+1]||section(index+1).jumps[0];
        const x=lip.x,h=height(x,-lip.s),v=lip.s===102?26.45:28;
        const slope=(height(x,-lip.s+.65)-height(x,-lip.s+1.75))/1.1;
        const vy=Math.max(1.8,v*slope)+3.3;
        // Preview the neutral takeoff, then tune the arc once at the lip.
        // Each coin remains fixed laterally, so steering and gusts matter.
        for(let d=10;d<=34;d+=12){
          const t=d/v,at=lip.s+d;
          coins.push({s:at,x,y:Math.max(height(x,-at),h+(vy-8.75*t)*t)+1.07,lip:lip.s,taken:false});
        }
        // Space the runs into short phrases, with a clear patch on landing.
        const end=next.s-48,start=lip.s+82;
        if(end>=start){
          const groups=Math.max(1,Math.ceil((end-start)/68)),room=(end-start)/groups;
          for(let j=0;j<groups;j++){
            const length=Math.min(36,room-(j<groups-1?12:0));
            for(let d=0;d<=length;d+=12)ground(start+j*room+d);
          }
        }
        for(let d=30;d>=6;d-=12)ground(next.s-d);
      }
      index++;
    }
    function reset(training=false){
      save();practice=training;previous=-Infinity;
      coins.length=0;index=0;
      Object.assign(run,{score:0,count:0,trickPoints:0,fallCount:0,notes:0});
      if(training)return;
      for(let d=18;d<=54;d+=12)ground(d);
      for(let d=72;d<=96;d+=12)ground(d);
      extend();
    }
    function takeoff(){
      if(practice)return;
      const downhill=s.speed*Math.cos(s.heading);
      if(downhill<9)return;
      for(const c of coins){
        if(c.lip===undefined||Math.abs(c.lip+s.z)>.45)continue;
        const t=(c.s+s.z)/downhill;
        c.y=Math.max(height(c.x,-c.s)+1.06,s.y+.97+(s.vy-8.75*(t+1/120))*t);
      }
    }
    function award(data){
      if(practice)return;
      run.score+=data.points;
      if(data.coin)run.count++;
      else run.trickPoints+=data.points;
      best=Math.max(best,run.score);
      onAward(data);
    }
    function tick(dt){
      ride.tick(dt);
      if(practice)return;
      const at=-s.z;
      while(coins.length&&coins[0].s<at-3)coins.shift();
      while(index*span<at+165)extend();
      if(s.phase!=='carve'&&s.phase!=='air')return;
      // Fixed steps travel <= 34 cm. Use the rider's full height for
      // pickups, including the board and helmet when clearing a kicker.
      for(const c of coins){
        const dz=c.s-at;
        if(dz>1.35)break;
        if(c.taken||dz< -1.35)continue;
        const dx=c.x-s.x,dy=Math.max(0,Math.abs(c.y-s.y-.87)-.60);
        if(dx*dx+dz*dz+dy*dy>1.35*1.35)continue;
        c.taken=true;
        run.notes=ride.totals.runTime-previous<.72?(run.notes+1)%6:0;
        previous=ride.totals.runTime;
        award({coin:c,points:value,note:run.notes});
      }
    }
    reset();
    return {run,coins,reset,tick,award,takeoff,save,get best(){return best;}};
  }
  globalThis.Endless={create,value};
})();
